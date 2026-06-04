const path = require("path");
const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const paginaUrl =
  "file:///" + path.resolve(__dirname, "../index.html").replace(/\\/g, "/");

async function testeLogin() {
  const options = new chrome.Options();
  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  try {
    await driver.get(paginaUrl);

    const titulo = await driver.findElement(By.id("titulo-principal"));
    const textoTitulo = await titulo.getText();
    console.log("Título da página:", textoTitulo);

    await driver.findElement(By.id("usuario")).sendKeys("admin");
    await driver.findElement(By.id("senha")).sendKeys("123456");
    await driver.findElement(By.id("btn-entrar")).click();

    const mensagem = await driver.wait(
      until.elementLocated(By.id("mensagem-login")),
      5000
    );
    await driver.wait(until.elementIsVisible(mensagem), 5000);

    const textoMensagem = await mensagem.getText();
    console.log("Mensagem de login:", textoMensagem);

    if (!textoMensagem.includes("Login realizado com sucesso!")) {
      throw new Error("Login falhou: " + textoMensagem);
    }

    console.log("Teste passou!");
  } finally {
    await driver.quit();
  }
}

testeLogin().catch(function (erro) {
  console.error("Teste falhou:", erro.message);
  process.exit(1);
});
