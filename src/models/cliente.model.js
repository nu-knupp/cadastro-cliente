export default function Cliente(id, nome, endereco, telefone, dataNascimento, status) {
    this.id = id;
    this.nome = nome;
    this.endereco = endereco;
    this.telefone = telefone;
    this.dataNascimento = dataNascimento;
    this.status = status;

    return {
        id: id,
        nome: nome,
        endereco: endereco,
        telefone: telefone,
        dataNascimento: dataNascimento,
        status: status
    }
}