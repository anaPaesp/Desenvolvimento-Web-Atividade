function CartaoPerfil() {
  return (
    <div className="card shadow border-0 mx-auto" style={{ maxWidth: '800px' }}>
      <div className="card-header bg-warning text-dark fw-bold text-center py-3">
        HISTÓRIA DA SELEÇÃO FEMININA DE FUTEBOL
      </div>
      
      <div className="card-body p-4 p-md-5">
        <h2 className="card-title text-success fw-bold text-center mb-4">
          A luta e a garra do futebol feminino no Brasil
        </h2>

        <p className="card-text text-secondary" style={{ textAlign: 'justify' }}>
          Muita gente não sabe, mas o futebol feminino no Brasil passou por poucas e boas 
          antes de chegar onde está hoje. Entre 1941 e 1979, as mulheres eram proibidas 
          por lei de jogar futebol no país. Mesmo assim, com muita insistência e paixão 
          pelo esporte, as pioneiras desafiaram as regras e abriram espaço para as 
          próximas gerações.
        </p>

        <p className="card-text text-secondary" style={{ textAlign: 'justify' }}>
          Com o tempo, nomes lendários como <strong>Sissi, Pretinha, Formiga, Cristiane e 
          Marta</strong> (que ganhou seis vezes o prêmio de melhor do mundo) colocaram a 
          Seleção no mapa global. De lá para cá, o time colecionou momentos históricos, 
          como o vice-campeonato mundial em 2007 e as medalhas de prata nas Olimpíadas de 
          2004, 2008 e 2024.
        </p>

        <h4 className="text-success fw-bold mt-4 mb-3">
          O momento atual: Renovação e novos talentos
        </h4>

        <p className="card-text text-secondary" style={{ textAlign: 'justify' }}>
          Hoje, a Seleção Brasileira vive uma fase importante de renovação e transição de 
          gerações. Com a chegada de uma comissão técnica moderna e a revelação de jovens 
          promessas que brilham tanto no campeonato brasileiro quanto no exterior, a equipe 
          tem buscado um estilo de jogo mais dinâmico, intenso e competitivo para bater 
          de frente com as principais potências mundiais.
        </p>

        <p className="card-text text-secondary" style={{ textAlign: 'justify' }}>
          Esse processo de reconstrução é fundamental para dar casca ao grupo. Unindo a 
          experiência de atletas veteranas que ainda servem de referência com a ousadia 
          das novatas, o time busca recuperar o protagonismo absoluto na América do Sul 
          e chegar afiado para o grande desafio que vem por aí.
        </p>

        <div className="alert alert-success mt-4 mb-4" role="alert">
          <h5 className="alert-heading fw-bold">O grande momento: Copa do Mundo de 2027</h5>
          <p className="mb-0">
            Agora, o cenário não podia ser melhor: o Brasil vai sediar a Copa do Mundo 
            Feminina em 2027! É a primeira vez que o torneio acontece na América do Sul, 
            dando à nossa Seleção a chance de buscar o título inédito jogando em casa e 
            com o apoio da torcida.
          </p>
        </div>

        <div className="text-center mt-4">
          <span className="badge bg-success p-2 me-2">8x Campeã da Copa América</span>
          <span className="badge bg-warning text-dark p-2 me-2">3x Prata Olímpica</span>
          <span className="badge bg-primary p-2">Sede em 2027</span>
        </div>
      </div>
    </div>
  );
}

export default CartaoPerfil;