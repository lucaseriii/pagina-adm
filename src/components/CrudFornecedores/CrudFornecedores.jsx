import { useState } from "react";
import "./CrudFornecedores.css";

function gerarId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

export default function CrudFornecedores() {
  const [fornecedores, setFornecedores] = useState([]);
  const [form, setForm] = useState({
    id: null,
    razaoSocial: "",
    nomeFantasia: "",
    cnpj: "",
    email: "",
    telefone: "",
    categoria: "",
  });

  const emEdicao = form.id !== null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({
      id: null,
      razaoSocial: "",
      nomeFantasia: "",
      cnpj: "",
      email: "",
      telefone: "",
      categoria: "",
    });
  }

  function adicionarFornecedor() {
    const novo = { id: gerarId(), ...form };
    setFornecedores([novo, ...fornecedores]);
    limparForm();
  }

  function iniciarEdicao(f) {
    setForm(f);
  }

  function atualizarFornecedor() {
    const atualizado = fornecedores.map((f) =>
      f.id === form.id ? { ...form } : f
    );
    setFornecedores(atualizado);
    limparForm();
  }

  function removerFornecedor(id) {
    if (window.confirm("Tem certeza que deseja remover este fornecedor?")) {
      setFornecedores(fornecedores.filter((f) => f.id !== id));
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarFornecedor();
    else adicionarFornecedor();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Cadastro de Fornecedores</h2>

      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label>Razão Social</label>
            <input
              type="text"
              name="razaoSocial"
              value={form.razaoSocial}
              onChange={handleChange}
              placeholder="Ex.: Fornecedora Ltda"
            />
          </div>

          <div className="form-field">
            <label>Nome Fantasia</label>
            <input
              type="text"
              name="nomeFantasia"
              value={form.nomeFantasia}
              onChange={handleChange}
              placeholder="Ex.: Loja XPTO"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label>CNPJ</label>
            <input
              type="text"
              name="cnpj"
              value={form.cnpj}
              onChange={handleChange}
              placeholder="00.000.000/0001-00"
            />
          </div>

          <div className="form-field">
            <label>E-mail</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="fornecedor@email.com"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label>Telefone</label>
            <input
              type="text"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              placeholder="(11) 97777-8888"
            />
          </div>

          <div className="form-field">
            <label>Categoria</label>
            <select
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
            >
              <option value="">Selecione</option>
              <option value="Materiais">Materiais</option>
              <option value="Serviços">Serviços</option>
              <option value="Logística">Logística</option>
              <option value="TI">TI</option>
              <option value="Outros">Outros</option>
            </select>
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Razão Social</th>
            <th>Nome Fantasia</th>
            <th>CNPJ</th>
            <th>E-mail</th>
            <th>Telefone</th>
            <th>Categoria</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {fornecedores.length === 0 ? (
            <tr>
              <td colSpan={7}>— Nenhum fornecedor cadastrado —</td>
            </tr>
          ) : (
            fornecedores.map((f) => (
              <tr key={f.id}>
                <td>{f.razaoSocial}</td>
                <td>{f.nomeFantasia}</td>
                <td>{f.cnpj}</td>
                <td>{f.email}</td>
                <td>{f.telefone}</td>
                <td>{f.categoria}</td>
                <td>
                  <button onClick={() => iniciarEdicao(f)}>Editar</button>
                  <button onClick={() => removerFornecedor(f.id)}>
                    Remover
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
