export const Functions = () => {
    const add = (a: number, b: number): number => {
        return a + b
    }

    return(
        <div>
            <h1>Función:  Suma 1 + 2 = {add(1,2) }</h1>
        </div>
    )
}
