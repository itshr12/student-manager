function Button({text,clr,onclk}){
    return(
        <button
        onClick={onclk}
        style={{
        backgroundColor: clr,
        padding: "9px 16px",
        border: "none",
        borderRadius: "7px",
        color: "white",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "500",
        marginRight: "8px",

        }}>{text}</button>
    )
}

export default Button;