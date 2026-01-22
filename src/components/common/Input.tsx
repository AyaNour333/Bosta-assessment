import { type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";


type BaseProps = {
    label: string;
    error?: string;
    type?: string;
};

type InputProps = BaseProps & InputHTMLAttributes<HTMLInputElement> & TextareaHTMLAttributes<HTMLTextAreaElement>;

const Input = ({ label, error, id, type, ...rest }: InputProps) => {
    const commonClasses = `w-full px-4 py-3 rounded-lg border transition-all outline-none bg-white ${
        error 
        ? "border-red-500 focus:ring-red-100 focus:border-red-500" 
        : "border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
    }`;

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (type === "number" && (e.key === "-" || e.key === "e")) {
        e.preventDefault();
        }
    };

    return (
        <div className="flex flex-col gap-2 w-full">
        <label htmlFor={id} className="text-sm font-semibold text-gray-700">
            {label}
        </label>
        
        {type === "textarea" ? (
            <textarea
            id={id}
            rows={4}
            className={`${commonClasses} resize-none`}
            {...rest}
            />
        ) : (
            <input
            id={id}
            type={type}
            min={type === "number" ? "0" : undefined} 
            onKeyDown={handleKeyDown} 
            className={commonClasses}
            {...rest}
            />
        )}
        
        {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
        </div>
    );
};

export default Input;