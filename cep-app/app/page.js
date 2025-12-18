"use client";

import { useState } from "react";

export default function Home() {
  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [erro, setErro] = useState("");

  function buscarCep() {
    if (!/\d{5}-?\d{3}/.test(cep)) {
      setErro("CEP inválido");
      limpar();
      return;
    }

    setErro("");

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((res) => res.json())
      .then((dados) => {
        if (dados.erro) {
          setErro("CEP não encontrado");
          limpar();
        } else {
          setRua(dados.logradouro);
          setBairro(dados.bairro);
          setCidade(dados.localidade);
          setEstado(dados.uf);
        }
      })
      .catch(() => {
        setErro("Erro ao buscar CEP");
        limpar();
      });
  }

  function limpar() {
    setRua("");
    setBairro("");
    setCidade("");
    setEstado("");
  }

  return (
    <main>
      <h2>Cadastro de Endereço</h2>

      <input
        type="text"
        placeholder="CEP"
        value={cep}
        onChange={(e) => setCep(e.target.value)}
      />

      <button onClick={buscarCep}>Buscar CEP</button>

      {erro && <div className="erro">{erro}</div>}

      <input
        type="text"
        placeholder="Rua"
        value={rua}
        onChange={(e) => setRua(e.target.value)}
      />

      <input
        type="text"
        placeholder="Bairro"
        value={bairro}
        onChange={(e) => setBairro(e.target.value)}
      />

      <input
        type="text"
        placeholder="Cidade"
        value={cidade}
        onChange={(e) => setCidade(e.target.value)}
      />

      <input
        type="text"
        placeholder="Estado"
        value={estado}
        onChange={(e) => setEstado(e.target.value)}
      />
    </main>
  );
}
