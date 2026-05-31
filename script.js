// ✅ prompt() : demander le prénom au chargement
window.addEventListener("load", function () {
  var nom = prompt("Bienvenue ! Quel est votre prénom ?");
  if (nom && nom.trim() !== "") {
    // ✅ document.getElementById() : modifier le message de bienvenue
    var msg = document.getElementById("welcome-msg");
    if (msg) {
      msg.innerHTML = "Bienvenue, <strong>" + nom + "</strong> ! Bonne visite sur ElectroShop 🛍️";
    }
  }
});

// ✅ alert() : après soumission du formulaire
function envoyerFormulaire() {
  var nom = document.getElementById("nom").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  if (!nom || !email || !message) {
    alert("Veuillez remplir tous les champs !");
    return false;
  }

  alert("Merci " + nom + " ! Votre message a bien été envoyé.");
  return false;
}
