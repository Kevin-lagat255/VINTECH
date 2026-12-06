import "dotenv/config";

const digits = value => String(value || "").replace(/\D/g, "");

function normalizeKenyanNumber(value) {
  let number = digits(value);
  if (number.startsWith("0") && number.length === 10) number = "254" + number.slice(1);
  else if (/^[17]\d{8}$/.test(number)) number = "254" + number;
  return number;
}

const configuredOwnerNumber = normalizeKenyanNumber(process.env.OWNER_NUMBER);
const ownerNumber = configuredOwnerNumber || "254729780404";
if (!/^254\d{9}$/.test(ownerNumber)) {
  throw new Error("OWNER_NUMBER must be a valid Kenyan number in international format, for example 254729780404.");
}
const configuredPrefix = process.env.PREFIX;
const prefix = configuredPrefix === undefined || configuredPrefix === "" ? "." : String(configuredPrefix);

const channel = Object.freeze({
  name: String(process.env.CHANNEL_NAME || "").trim(),
  jid: String(process.env.CHANNEL_JID || "120363410288357345@newsletter").trim()
});
const configuredLanguage = process.env.BOT_LANGUAGE || process.env.LANGUAGE;
const language = /^(?:en|English)(?:[_:-].*)?$/i.test(String(configuredLanguage || "English")) ? "English" : String(configuredLanguage || "English").trim() || "English";

export default Object.freeze({
  name: String(process.env.BOT_NAME || "VINTECH").trim() || "VINTECH",
  version: String(process.env.BOT_VERSION || "1.0.0").trim() || "1.0.0",
  prefix,
  ownerName: String(process.env.OWNER_NAME || "VINTECH").trim() || "VINTECH",
  ownerNumber,
  ownerNumbers: Object.freeze([ownerNumber]),
  ownerEmail: String(process.env.OWNER_EMAIL || "vookevin255@gmail.com").trim(),
  country: String(process.env.COUNTRY || "Kenya").trim() || "Kenya",
  countryCode: String(process.env.COUNTRY_CODE || "+254").trim() || "+254",
  timezone: String(process.env.TIMEZONE || "Africa/Nairobi").trim() || "Africa/Nairobi",
  language,
  defaultMode: String(process.env.BOT_MODE || "public").toLowerCase() === "private" ? "private" : "public",
  sessionDirectory: String(process.env.VINTECH_SESSION_DIR || process.env.FEI_SESSION_DIR || "./auth_info_baileys").trim() || "./auth_info_baileys",
  dataDirectory: String(process.env.VINTECH_DATA_DIR || process.env.FEI_DATA_DIR || "./data").trim() || "./data",
  logLevel: String(process.env.LOG_LEVEL || "info").trim().toLowerCase(),
  browser: "Chrome",
  channel,
  imageUrl: String(process.env.BOT_IMAGE_URL || "").trim(),
  botUrl: String(process.env.BOT_URL || "").trim()
});
