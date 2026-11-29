
document.addEventListener("DOMContentLoaded", function () {

    // TELAS

    const alertScreen = document.getElementById("alertScreen");
    const missionScreen = document.getElementById("missionScreen");
    const resultScreen = document.getElementById("resultScreen");
    const completionScreen = document.getElementById("completionScreen");

    // BOTÕES

    const startButton = document.getElementById("startButton");
    const confirmButton = document.getElementById("confirmButton");
    const retryButton = document.getElementById("retryButton");
    const continueButton = document.getElementById("continueButton");

    // ALTERNATIVAS

    const alternatives = document.querySelectorAll(".alternative");

    // ELEMENTOS DO RESULTADO

    const resultIcon = document.getElementById("resultIcon");
    const resultLabel = document.getElementById("resultLabel");
    const resultTitle = document.getElementById("resultTitle");
    const resultDescription = document.getElementById("resultDescription");
    const resultExplanation = document.getElementById("resultExplanation");

    let selectedAnswer = null;


    // INICIAR MISSÃO

    startButton.addEventListener("click", function () {

        alertScreen.classList.add("hidden");
        missionScreen.classList.remove("hidden");

    });


    // SELECIONAR ALTERNATIVA

    alternatives.forEach(function (alternative) {

        alternative.addEventListener("click", function () {

            alternatives.forEach(function (item) {
                item.classList.remove("selected");
            });

            alternative.classList.add("selected");

            selectedAnswer = alternative.dataset.answer;

            confirmButton.disabled = false;

        });

    });


    // CONFIRMAR RESPOSTA

    confirmButton.addEventListener("click", function () {

        if (!selectedAnswer) return;

        missionScreen.classList.add("hidden");
        resultScreen.classList.remove("hidden");


        if (selectedAnswer === "C") {

            // RESPOSTA CORRETA

            resultIcon.textContent = "✓";
            resultIcon.classList.add("success");

            resultLabel.textContent = "THREAT NEUTRALIZED";

            resultTitle.textContent = "OPERAÇÃO CONCLUÍDA";

            resultDescription.textContent =
                "AMEAÇA NEUTRALIZADA. Excelente trabalho, agente!";

            resultExplanation.textContent =
                "Você identificou a tentativa de engenharia social e escolheu o procedimento correto. Nunca compartilhe informações confidenciais, verifique solicitações por canais oficiais e reporte atividades suspeitas.";

            resultExplanation.classList.add("success-box");

            continueButton.classList.remove("hidden");
            retryButton.classList.add("hidden");

        } else {

            // RESPOSTA INCORRETA

            resultIcon.textContent = "!";
            resultIcon.classList.remove("success");

            resultLabel.textContent = "SECURITY BREACH DETECTED";

            resultTitle.textContent = "AMEAÇA NÃO IDENTIFICADA";

            resultDescription.textContent =
                "A equipe identificou um procedimento inseguro. Analise a orientação abaixo e tente novamente.";

            if (selectedAnswer === "A") {

                resultExplanation.textContent =
                    "Compartilhar senhas, mesmo com alguém que se apresenta como suporte técnico, pode permitir que criminosos assumam o controle da conta. Senhas são pessoais e nunca devem ser compartilhadas.";

            } else {

                resultExplanation.textContent =
                    "Links suspeitos podem direcionar a páginas falsas criadas para roubar credenciais. Nunca utilize links de mensagens suspeitas para verificar solicitações. Procure sempre os canais oficiais da organização.";

            }

            resultExplanation.classList.remove("success-box");

            retryButton.classList.remove("hidden");
            continueButton.classList.add("hidden");

        }

    });


    // TENTAR NOVAMENTE

    retryButton.addEventListener("click", function () {

        selectedAnswer = null;

        alternatives.forEach(function (item) {
            item.classList.remove("selected");
        });

        confirmButton.disabled = true;

        resultScreen.classList.add("hidden");
        missionScreen.classList.remove("hidden");

    });


    // CONTINUAR PARA A TELA DE CONCLUSÃO

    continueButton.addEventListener("click", function () {

        resultScreen.classList.add("hidden");
        completionScreen.classList.remove("hidden");

    });

});
