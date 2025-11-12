import { useState } from "react";
import * as Yup from "yup"
import { Formik, Form  } from "formik";
import Input from "./Components/Input";
import Button from "./Components/Button";
import Container from "./Components/Container";
import Section from "./Components/Section";
import Balance from "./Components/Balance";

/**
 * Se utiliza la libreria de Yup para
 * las validaciones. es sumamente facil
 */

const compoundInterest = (deposit, contribution, years, rate) => {
  let total = deposit
  for (let i = 0; i < years; i++) {
    total = (total + contribution) * (rate + 1)
  }
  return Math.round(total)
}

/**
 * Se aplica la siguiente función para dar un formato en
 * dolares con el precio de dolares.
 */
const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function App() {
  const [balance, setBalance] = useState("")
  const handleSubmit = ({deposit, contribution, years, rate}) => {
    const val = compoundInterest(Number(deposit), Number(contribution), Number(years), Number(rate))
    setBalance(formatter.format(val))
  }
  return (
    <Container>
      <Section>
        <Formik
          initialValues={{
            deposit: "",
            contribution: "",
            years: "",
            rate: "",
          }}
          onSubmit={handleSubmit}
          validationSchema={Yup.object({
            deposit: Yup.number().required("Obligatorio").typeError("Debe ser un número"),
            contribution: Yup.number().required("Obligatorio").typeError("Debe ser un número"),
            years: Yup.number().required("Obligatorio").typeError("Debe ser un número"),
            rate: Yup.number().required("Obligatorio").typeError("Debe ser un número").min(0, "El valor minimo es 0").max(1, "El valor maximo es 1"),
          })}
        >
          <Form>
            <Input name="deposit" label="Deposito inicial"/>
            <Input name="contribution" label="Contribución anual"/>
            <Input name="years" label="Años"/>
            <Input name="rate" label="Interés estimado"/>
            <Button type="submit" >Calcular</Button>
          </Form>
        </Formik>
        {/* {balance !== "" ? `Balance final: ${balance}` : null} */}
        {balance !== "" ? <Balance>Balance final: {balance}</Balance> : null}
      </Section>
    </Container>
  )
}

export default App;
