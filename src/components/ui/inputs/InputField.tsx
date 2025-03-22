import { ErrorMessage, Field, useField } from "formik";

interface InputFieldProps {
    type: string;
    name: string;
    placeholder?: string;
    label: string;
    required?: boolean;
    classes?: string;
}

const InputField:React.FC <InputFieldProps> = ({
        type,
        name,
        placeholder,
        label = '',
        required = true,
        classes = '',
        ...rest
    }) => {
    const [field, meta, helpers] = useField(name);

    return (
        <>
        {label && (
            <label className="mb-1 text-sm block font-semibold">{label} {required && <span className="text-red-500">*</span>} </label>
        )}
            <Field 
                type={type} 
                id={name}
                name={name}
                placeholder={placeholder}
                required={required}
                className={`w-full rounded-xl px-4 py-1 h-12 outline-mainColor bg-white border  ${ meta.touched && meta.error ? "border-red-500" : "border-zinc-300" } ${classes}`}  
                {...rest}
            />
            {meta.touched && meta.error ? (
                <div className="text-red-500 text-xs mt-1">{meta.error}</div>
            ) : null}
        </>
    )
}
export default InputField;