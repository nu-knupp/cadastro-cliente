export default function Cliente(id, nome, endereco, telefone, status) {
    this.id = id;
    this.nome = nome;
    this.endereco = endereco;
    this.telefone = telefone;
    this.status = status;

    return {
        id: id,
        nome: nome,
        endereco: endereco,
        telefone: telefone,
        status: status
    }
}