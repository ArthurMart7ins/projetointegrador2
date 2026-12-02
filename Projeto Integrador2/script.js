const SUPABASE_URL = "https://bzfdkhtkqsjfzsmagmwt.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_Wi80AvAnKWAQwVqgRPzZjA_dP6tS5JJ";

const clienteSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


async function carregarPainel() {

    const usuarioEmail =
        document.getElementById("usuarioEmail");

    const usuarioId =
        document.getElementById("usuarioId");

    if (!usuarioEmail || !usuarioId) {
        return;
    }

    const { data, error } =
        await clienteSupabase.auth.getUser();

    if (error || !data.user) {

        window.location.href =
            "index.html";

        return;
    }

    usuarioEmail.textContent =
        data.user.email;

    usuarioId.textContent =
        data.user.id;
}