const crypto = require("crypto");

const SECRET = "mininet-super-secret";

function base64Encode(obj) {
  return Buffer.from(JSON.stringify(obj)).toString("base64url");
}


function base64Decode(str) {
  return JSON.parse(Buffer.from(str, "base64url").toString());
}

function sign(data) {
  return crypto
    .createHmac("sha256", SECRET)
    .update(data)
    .digest("base64url");
}

function createToken(payload) {
  
  const exp = Date.now() + 60 * 60 * 1000;

  const tokenPayload = {
    ...payload,
    exp
  };

  const encodedPayload = base64Encode(tokenPayload);
  const signature = sign(encodedPayload);

  return `${encodedPayload}.${signature}`;
}


function verifyToken(token) {
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;

  const expectedSignature = sign(encodedPayload);

  if (signature.length !== expectedSignature.length) {
    return null;
  }

  const validSignature = crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );

  if (!validSignature) return null;

  let payload;
  try {
    payload = base64Decode(encodedPayload);
  } catch {
    return null;
  }


  if (payload.exp < Date.now()) {
    return null;
  }

  return payload;
}

module.exports = {
  createToken,
  verifyToken
};
