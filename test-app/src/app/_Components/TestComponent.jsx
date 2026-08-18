export const TestComponent = (props) => {
    return (
        <div>
            <div>Food name: {props.name}</div>
            <div>Food price: {props.price}</div>
            <div>{TestComponent.price > 20000 ? "unetei" : "hymdhan"}</div>
        </div>
    )
}
 