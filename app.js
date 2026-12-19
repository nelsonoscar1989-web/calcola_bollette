function leggiNumero(id) {
  const raw = document.getElementById(id).value.replace(",", ".").trim();
  const val = parseFloat(raw);
  return Number.isNaN(val) ? 0 : val;
}

const segSelect = document.getElementById("segnalazioni");
for (let i = 0; i < 100; i++) {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = i;
  segSelect.appendChild(opt);
}

document.getElementById("calcola").addEventListener("click", () => {
  const consumo = leggiNumero("consumo");
  const punMese = leggiNumero("punMese");

  const spread = 0.034;
  const reteOneri = 0.045;
  const potenzaPrezzo = 1.97;

  const punSpread = punMese + spread;
  document.getElementById("punSpread").value = punSpread.toFixed(5);

  const spesaEnergia = punSpread * consumo;
  document.getElementById("spesaEnergia").value = spesaEnergia.toFixed(2);

  const spesaRete = reteOneri * consumo;
  document.getElementById("spesaRete").value = spesaRete.toFixed(2);

  const vendita = leggiNumero("vendita");
  const oneriGenerali = leggiNumero("oneriGenerali");
  const potenzaContatore = leggiNumero("potenzaContatore");

  const potenzaOutput = potenzaContatore * potenzaPrezzo;
  document.getElementById("potenzaOutput").value = potenzaOutput.toFixed(2);

  const segnalazioni = parseInt(document.getElementById("segnalazioni").value, 10) || 0;
  const sconto = segnalazioni * 10;
  document.getElementById("sconto").value = "-" + sconto.toFixed(2);

  const accise = leggiNumero("accise");

  const totaleParziale =
    spesaEnergia +
    spesaRete +
    vendita +
    oneriGenerali +
    potenzaOutput +
    accise -
    sconto;

  const baseIva = Math.max(0, totaleParziale);
  const iva = baseIva * 0.10;
  document.getElementById("iva").value = iva.toFixed(2);

  const totale = totaleParziale + iva;

  document.getElementById("output").textContent =
    `Totale parziale: ${totaleParziale.toFixed(2)} €\n` +
    `IVA (10%): ${iva.toFixed(2)} €\n` +
    `Totale bolletta: ${totale.toFixed(2)} €`;
});

document.getElementById("cancella").addEventListener("click", () => {
  [
    "consumo",
    "punMese",
    "punSpread",
    "spesaEnergia",
    "spesaRete",
    "vendita",
    "oneriGenerali",
    "potenzaContatore",
    "potenzaOutput",
    "accise",
    "sconto",
    "iva"
  ].forEach((id) => {
    document.getElementById(id).value = "";
  });

  document.getElementById("segnalazioni").value = 0;
  document.getElementById("output").textContent = "";
});
