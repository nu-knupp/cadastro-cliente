import React, { useState, useEffect } from 'react';
import PropTypes, { func } from 'prop-types';
import { Button, Form, Jumbotron, Modal } from 'react-bootstrap';
import { GoArrowLeft } from "react-icons/go";
import { navigate, A } from 'hookrouter';
import Swal from 'sweetalert2';

function Atualizar(props) {

    const [nome, setNome] = useState('');
    const [endereco, setEndereco] = useState('');
    const [telefone, setTelefone] = useState('');
    const [dataNascimento, setDataNascimento] = useState('');
    const [status, setStatus] = useState('');
    const [carregarCliente, setCarregarCliente] = useState(true);

    useEffect(() => {
        if (carregarCliente) {
            const clientesDB = localStorage['clientes'];
            const clientes = clientesDB ? JSON.parse(clientesDB) : [];
            const cliente = clientes.filter(
                c => c.id === parseInt(props.id)
            )[0];
            setNome(cliente.nome);
            setEndereco(cliente.endereco);
            setTelefone(cliente.telefone);
            setDataNascimento(cliente.dataNascimento);
            setStatus(cliente.status);
            setCarregarCliente(false)
        };
    }, [carregarCliente], [props]);

    function atualizar(event) {
        event.preventDefault();
        Swal.fire({
            title: 'Você deseja salvar as alterações?',
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: `Salvar`,
            denyButtonText: `Não salvar`,
        }).then((result) => {
            if (result.isConfirmed) {
                const clientesDB = localStorage['clientes'];
                let clientes = clientesDB ? JSON.parse(clientesDB) : [];
                clientes = clientes.map(clienteObj => {
                    if (clienteObj.id === parseInt(props.id)) {
                        clienteObj.nome = nome;
                        clienteObj.endereco = endereco;
                        clienteObj.telefone = telefone;
                        clienteObj.dataNascimento = dataNascimento;
                        clienteObj.status = status;
                    }
                    return clienteObj;
                })
                localStorage['clientes'] = JSON.stringify(clientes);
                Swal.fire('As alterações foram salvas!', '', 'success')
            } else if (result.isDenied) {
                Swal.fire('Changes are not saved', '', 'info')
            }
            handleFechar();
        })
    }

    function handleFechar() {
        navigate('/')
    }

    function handleTxtNome(event) {
        setNome(event.target.value);
    }

    function handleTxtEndereco(event) {
        setEndereco(event.target.value);
    }

    function handleTxtTelefone(event) {
        setTelefone(event.target.value);
    }

    function handleTxtDataNascimento(event) {
        setDataNascimento(event.target.value);
    }

    function handleTxtStatus(event) {
        setStatus(event.target.value);
    }

    return (
        <div>
            <h1 className="text-center">ATUALIZAR CLIENTE</h1>
            <Jumbotron>
                <Form onSubmit={atualizar}>
                    <Form.Group>
                        <Form.Label >
                            Nome:
                </Form.Label>
                        <Form.Control type="text"
                            placeholder="Digite o nome do cliente."
                            value={nome}
                            onChange={handleTxtNome}
                            required />
                    </Form.Group>
                    <Form.Group>
                        <Form.Label >
                            Endereço:
                </Form.Label>
                        <Form.Control type="text"
                            placeholder="Digite o endereço do cliente."
                            value={endereco}
                            onChange={handleTxtEndereco}
                            required />
                    </Form.Group>
                    <Form.Group>
                        <Form.Label >
                            Telefone:
                </Form.Label>
                        <Form.Control type="text"
                            placeholder="Ex.: (00) 00000-0000"
                            value={telefone}
                            onChange={handleTxtTelefone}
                            style={{ width: 252 }}
                            maxLength="15"
                            required />
                    </Form.Group>
                    <Form.Group>
                        <Form.Label >
                            Data de Nascimento:
                </Form.Label>
                        <Form.Control type="date"
                            value={dataNascimento}
                            onChange={handleTxtDataNascimento}
                            style={{ width: 252 }}
                            maxLength="15"
                            required />
                    </Form.Group>
                    <Form.Group>
                        <Form.Label >
                            Status:
                </Form.Label>
                        <Form.Control as="select"
                            value={status}
                            onChange={handleTxtStatus}
                            maxLength="15"
                            required
                            style={{ width: 252 }} >
                            <option hidden>Selecione o status do cliente.</option>
                            <option>Ativo</option>
                            <option>Inativo</option>
                            <option>Excluído</option>
                        </Form.Control>
                    </Form.Group>
                    <A href="/" className="btn btn-light">
                        <GoArrowLeft style={{ marginRight: 3 }} />
                  Voltar
              </A>
              &nbsp;
              <Button variant="success" type="submit">
                        Atualizar
              </Button>
                </Form>
            </Jumbotron>
        </div>
    );
}

Atualizar.propTypes = {
    id: PropTypes.number.isRequired,
};

export default Atualizar;