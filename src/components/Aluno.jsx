

const Aluno = (props) => {
  return (
    <>
    <h5>Props</h5>
     <p>O nome do aluno é: {props.nome}</p>
     <p>A idade do aluno é: {props.idade}</p>
    </>
  )
}

export default Aluno
