const crypto = require("crypto");


function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const iterations = 100000;

  const hash = crypto.pbkdf2Sync(
    password,
    salt,
    iterations,
    64,
    "sha512"
  ).toString("hex");

  return `pbkdf2$${iterations}$${salt}$${hash}`;
}


function verifyPassword(password, stored) {
  const [algo, iterations, salt, originalHash] = stored.split("$");

  const hash = crypto.pbkdf2Sync(
    password,
    salt,
    Number(iterations),
    64,
    "sha512"
  ).toString("hex");

  return crypto.timingSafeEqual(
    Buffer.from(hash, "hex"),
    Buffer.from(originalHash, "hex")
  );
}


module.exports = {
  hashPassword,
  verifyPassword
};

