const PUBLIC_CONFIG_KEYS = [
  'apiKey', 'authDomain', 'databaseURL', 'projectId', 'storageBucket',
  'messagingSenderId', 'appId', 'measurementId'
];

function json(data, status = 200, headers = {}) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', ...headers }
  });
}

async function handleWorkspaceConfig(request) {
  if (!['GET', 'POST'].includes(request.method)) {
    return json({ error: 'Method not allowed' }, 405, { Allow: 'GET, POST' });
  }

  let env;
  try {
    env = JSON.parse(process.env.CAMVIS_WORKSPACE_CONFIG);
    if (!env.firebase?.apiKey || !env.firebase.projectId || !env.firebase.databaseURL ||
        !env.masterUid || !Array.isArray(env.legacyAdminUids) ||
        !Array.isArray(env.legacyKnownAccounts)) throw new Error('Incomplete configuration');
  } catch {
    return json({ error: 'Workspace configuration unavailable' }, 503);
  }
  const config = Object.fromEntries(PUBLIC_CONFIG_KEYS
    .filter(key => typeof env.firebase[key] === 'string')
    .map(key => [key, env.firebase[key]]));
  if (request.method === 'GET') return json(config);

  const token = /^Bearer ([A-Za-z0-9._-]{1,8192})$/.exec(request.headers.get('Authorization') || '')?.[1];
  if (!token) return json({ error: 'Authentication required' }, 401);

  let identity;
  let claims;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) throw new Error('Invalid ID token');
    claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    if (claims.aud !== config.projectId ||
        claims.iss !== `https://securetoken.google.com/${config.projectId}` ||
        typeof claims.sub !== 'string' || !claims.sub || !Number.isFinite(claims.auth_time) ||
        !Number.isFinite(claims.exp) || claims.exp <= Date.now() / 1000) throw new Error('Invalid ID token');
  } catch {
    return json({ error: 'Invalid Firebase session' }, 401);
  }

  try {
    const endpoint = new URL('https://identitytoolkit.googleapis.com/v1/accounts:lookup');
    endpoint.searchParams.set('key', config.apiKey);
    const response = await globalThis.fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: token }),
      signal: AbortSignal.timeout(5000)
    });
    if (response.status >= 500 || response.status === 429) {
      return json({ error: 'Firebase is temporarily unavailable' }, 503);
    }
    if (response.ok) identity = (await response.json()).users?.[0];
  } catch {
    return json({ error: 'Firebase is temporarily unavailable' }, 503);
  }
  if (!identity?.localId || identity.localId !== claims.sub || identity.disabled ||
      Number(identity.validSince || 0) > claims.auth_time) {
    return json({ error: 'Invalid Firebase session' }, 401);
  }

  const uid = identity.localId;
  const isMaster = uid === env.masterUid;
  const isLegacy = env.legacyAdminUids.includes(uid);
  return json({
    masterUid: isMaster ? uid : null,
    primaryLegacyAdminUid: uid === env.primaryLegacyAdminUid ? uid : null,
    legacyAdminUids: isMaster ? env.legacyAdminUids : (isLegacy ? [uid] : []),
    legacyKnownAccounts: isMaster
      ? env.legacyKnownAccounts
      : env.legacyKnownAccounts.filter(account => account.uid === uid)
          .map(({ uid, defaultLabel }) => ({ uid, defaultLabel }))
  });
}

export default { fetch: handleWorkspaceConfig };
