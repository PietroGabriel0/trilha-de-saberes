document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formSugestao");

    if (!formulario) return;

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        if (!nome || !email || !mensagem) {
            alert("Por favor, preencha todos os campos.");
            return;
        }

        const { error } = await window.supabaseClient
            .from("sugestao")
            .insert([
                {
                    nome: nome,
                    email: email,
                    mensagem: mensagem
                }
            ]);

        if (error) {
            console.error("Erro ao enviar:", error);
            alert("Não foi possível enviar a sugestão.");
            return;
        }

        alert("Sugestão enviada com sucesso!");
        formulario.reset();
    });
});