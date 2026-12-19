function leggiNumero(id, defaultVal = 0) {
  const raw = document.getElementById(id).value.replace(",", ".").trim();
  if (raw === "") return defaultVal;
  const val = parseFloat(raw);
  return Number.isNaN(val) ? defaultVal : val;
}

const segSelect = document.getElementById("segnalazioni");
for (let i = 0; i < 100; i++) {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = i;
  segSelect.appendChild(opt);
}

// Quote fisse abitazione (NWG)
const QUOTA_VENDITA_FISSA = 3.51;
const ONERI_GENERALI_FISSI = 3.81;

// Accisa residenziale (ADM/ARERA)
const ALIQUOTA_ACCISA_RES = 0.0227;

function calcolaAccisaResidenziale(consumo, potenzaKw, isResidente = true) {
  if (consumo <= 0) return 0;

  // Fuori residenza o potenza > 3 kW: accisa su tutti i kWh
  if (!isResidente || potenzaKw > 3) {
    return consumo * ALIQUOTA_ACCISA_RES;
  }

  // Residenza fino a 3 kW: esenzione primi 150 kWh, ridotta tra 220 e 300, nulla oltre 300
  let kWhEsenti = 0;
  if (consumo <= 150) {
    kWhEsenti = consumo;
  } else if (consumo <= 220) {
    kWhEsenti = 150;
  } else if (consumo < 300) {
    kWhEsenti = Math.max(0, 150 - (consumo - 220));
  } else {
    kWhEsenti = 0;
  }

  const kWhTassati = Math.max(0, consumo - kWhEsenti);
  return kWhTassati * ALIQUOTA_ACCISA_RES;
}

document.getElementById("vendita").value = QUOTA_VENDITA_FISSA.toFixed(2);
document.getElementById("oneriGenerali").value = ONERI_GENERALI_FISSI.toFixed(2);

document.getElementById("calcola").addEventListener("click", () => {
  const consumo = leggiNumero("consumo", 0);
  const punMese = leggiNumero("punMese", 0);

  const spread = 0.034;
  const reteOneri = 0.045;
  const potenzaPrezzo = 1.97;

  const punSpread = punMese + spread;
  document.getElementById("punSpread").value = punSpread.toFixed(5);

  const spesaEnergia = punSpread * consumo;
  document.getElementById("spesaEnergia").value = spesaEnergia.toFixed(2);

  const spesaRete = reteOneri * consumo;
  document.getElementById("spesaRete").value = spesaRete.toFixed(2);

  const vendita = leggiNumero("vendita", QUOTA_VENDITA_FISSA);
  const oneriGenerali = leggiNumero("oneriGenerali", ONERI_GENERALI_FISSI);
  const potenzaContatore = leggiNumero("potenzaContatore", 3);

  const potenzaOutput = potenzaContatore * potenzaPrezzo;
  document.getElementById("potenzaOutput").value = potenzaOutput.toFixed(2);

  const segnalazioni = parseInt(document.getElementById("segnalazioni").value, 10) || 0;
  const sconto = segnalazioni * 10;
  document.getElementById("sconto").value = "-" + sconto.toFixed(2);

  const accisaAuto = calcolaAccisaResidenziale(consumo, potenzaContatore, true);
  const accise = leggiNumero("accise", accisaAuto);
  document.getElementById("accise").value = accise.toFixed(2);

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
    `Accise (residenziale): ${accise.toFixed(2)} €\n` +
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
    "potenzaContatore",
    "potenzaOutput",
    "accise",
    "sconto",
    "iva"
  ].forEach((id) => {
    document.getElementById(id).value = "";
  });

  document.getElementById("vendita").value = QUOTA_VENDITA_FISSA.toFixed(2);
  document.getElementById("oneriGenerali").value = ONERI_GENERALI_FISSI.toFixed(2);

  document.getElementById("segnalazioni").value = 0;
  document.getElementById("output").textContent = "";
});
