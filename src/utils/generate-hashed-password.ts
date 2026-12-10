import { hashPassword } from "@/lib/login/manage-login";

(async () => {
  const minhaSenha = "sua_senha_aqui"; // NÃO ESQUECER DE APAGAR SUA SENHA DAQUI
  const hashDaSuaSenhaEmBase64 = await hashPassword(minhaSenha);

  console.log({ hashDaSuaSenhaEmBase64 });
})();
