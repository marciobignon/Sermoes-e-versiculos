const AUTH_KEY = "sermoes_auth_v1";

async function validarLogin(usuario, senha) {
  const res = await fetch(`./auth.json?v=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Não foi possível carregar auth.json");
  const data = await res.json();
  const u = (usuario || "").trim().toLowerCase();
  const s = (senha || "").trim();

  const match = (data.users || []).find(
    (item) => item.usuario.toLowerCase() === u && item.senha === s
  );
  if (!match) return null;

  const sessao = {
    usuario: match.usuario,
    nome: match.nome,
    role: match.role,
    ts: Date.now()
  };
  sessionStorage.setItem(AUTH_KEY, JSON.stringify(sessao));
  return sessao;
}

function obterSessao() {
  try {
    return JSON.parse(sessionStorage.getItem(AUTH_KEY) || "null");
  } catch {
    return null;
  }
}

function sairDoLogin() {
  sessionStorage.removeItem(AUTH_KEY);
  location.reload();
}
