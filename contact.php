<?php
// À MODIFIER : l'adresse e-mail qui reçoit les messages du formulaire
$destinataire = "ton-adresse@exemple.fr";

header("Content-Type: application/json; charset=utf-8");

function repondre($ok, $message) {
    echo json_encode(["ok" => $ok, "message" => $message]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    repondre(false, "Méthode non autorisée.");
}

$nom   = trim(strip_tags($_POST["nom"] ?? ""));
$email = trim($_POST["email"] ?? "");
$msg   = trim(strip_tags($_POST["msg"] ?? ""));

if ($nom === "" || $msg === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    repondre(false, "Merci de remplir correctement tous les champs.");
}

$sujet   = "Message de " . str_replace(["\r", "\n"], " ", $nom);
$corps   = $msg . "\n\n" . $nom . " – " . $email;
$entetes = "From: " . $destinataire . "\r\n"
         . "Reply-To: " . $email . "\r\n"
         . "Content-Type: text/plain; charset=utf-8";

$ok = mail($destinataire, "=?UTF-8?B?" . base64_encode($sujet) . "?=", $corps, $entetes);
repondre($ok, $ok ? "Message envoyé, merci !" : "L'envoi a échoué, réessaie plus tard.");
