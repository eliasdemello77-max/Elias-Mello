
"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

export default function CadastroVeiculo() {
  const [form, setForm] = useState({
    placa: "",
    tipo: "Bitruck",
    marca: "",
    modelo: "",
    ano: "",
    capacidade: "",
    renavam: "",
    status: "Ativo",
  });

  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);

  function atualizar(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function cadastrar(e) {
    e.preventDefault();
    setMensagem("");

    if (!form.placa.trim() || !form.modelo.trim()) {
      setMensagem("Preencha a placa e o modelo.");
      return;
    }

    setSalvando(true);

    const { error } = await supabase
      .from("veiculos")
      .insert([{
        placa: form.placa.trim().toUpperCase(),
        tipo: form.tipo,
        marca: form.marca,
        modelo: form.modelo,
        ano: form.ano ? Number(form.ano) : null,
        capacidade: form.capacidade
          ? Number(form.capacidade)
          : null,
        renavam: form.renavam,
        status: form.status,
      }]);

    setSalvando(false);

    if (error) {
      setMensagem("Erro ao cadastrar: " + error.message);
      return;
    }

    setMensagem("Veículo cadastrado com sucesso!");

    setForm({
      placa: "",
      tipo: "Bitruck",
      marca: "",
      modelo: "",
      ano: "",
      capacidade: "",
      renavam: "",
      status: "Ativo",
    });
  }

  const campo = {
    width: "100%",
    padding: "13px",
    borderRadius: "8px",
    border: "1px solid #334155",
    background: "#172235",
    color: "#fff",
    marginTop: "6px",
    boxSizing: "border-box",
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0b1120",
      color: "#fff",
      padding: "24px",
      fontFamily: "Arial, sans-serif",
    }}>
      <h1>Cadastro de Veículos</h1>
      <p style={{ color: "#aab7ca" }}>
        Brandt Transportes
      </p>

      <form onSubmit={cadastrar}>
        {[
          ["placa", "Placa", "ABC1D23"],
          ["marca", "Marca", "Ex.: Volvo"],
          ["modelo", "Modelo", "Ex.: FH 540"],
          ["ano", "Ano", "2026"],
          ["capacidade", "Capacidade em kg", "Ex.: 15000"],
          ["renavam", "RENAVAM", "Número do RENAVAM"],
        ].map(([name, label, placeholder]) => (
          <div key={name} style={{ marginTop: "16px" }}>
            <label>{label}</label>
            <input
              name={name}
              value={form[name]}
              onChange={atualizar}
              placeholder={placeholder}
              style={campo}
              required={name === "placa" || name === "modelo"}
              type={name === "ano" || name === "capacidade"
                ? "number"
                : "text"}
            />
          </div>
        ))}

        <div style={{ marginTop: "16px" }}>
          <label>Tipo de veículo</label>
          <select
            name="tipo"
            value={form.tipo}
            onChange={atualizar}
            style={campo}
          >
            <option>Bitruck</option>
            <option>Carreta</option>
            <option>Caminhão</option>
            <option>Truck</option>
            <option>3/4</option>
            <option>Van</option>
            <option>Outro</option>
          </select>
        </div>

        <div style={{ marginTop: "16px" }}>
          <label>Status</label>
          <select
            name="status"
            value={form.status}
            onChange={atualizar}
            style={campo}
          >
            <option>Ativo</option>
            <option>Em manutenção</option>
            <option>Inativo</option>
          </select>
        </div>

        {mensagem && (
          <p style={{
            marginTop: "18px",
            color: mensagem.includes("sucesso")
              ? "#4ade80"
              : "#f87171",
          }}>
            {mensagem}
          </p>
        )}

        <button
          type="submit"
          disabled={salvando}
          style={{
            width: "100%",
            padding: "16px",
            marginTop: "24px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          {salvando ? "Salvando..." : "SALVAR VEÍCULO"}
        </button>
      </form>

      <Link
        href="/frota"
        style={{
          display: "block",
          color: "#93c5fd",
          textAlign: "center",
          marginTop: "24px",
          textDecoration: "none",
        }}
      >
        ← Voltar para Frota
      </Link>
    </main>
  );
}
