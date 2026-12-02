import './Button.css'

interface ButtonProps {
    text: string;
    onClick: () => void;
    type?: "DEFAULT" | "POSITIVE" | "NEGATIVE";
}

const Button = ({ text, type, onClick }: ButtonProps) => {
    return <button
        className={`Button Button_${type}`}
        onClick={onClick}>
        {text}
    </button>;
};

export default Button; 