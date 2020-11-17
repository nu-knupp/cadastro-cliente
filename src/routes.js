import React from 'react';
import { useRoutes } from 'hookrouter';
import Listar from './listar/listar';
import Cadastrar from './cadastrar/cadastrar';
import Atualizar  from './atualizar/atualizar';

const routes = {
  '/': () => <Listar />,
  '/cadastrar': () => <Cadastrar />,
  '/atualizar/:id': ({id}) => <Atualizar id={id} />
};

function Routes() {
  return useRoutes(routes);
}

export default Routes;
