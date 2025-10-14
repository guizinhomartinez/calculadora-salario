import type { ReactNode, RefObject } from "react";

export default function FormsInput({
    text,
    changeInput,
    placeholder,
    children,
    value,
    onChange,
    ref,
}: {
    text: string;
    placeholder: string;
    changeInput?: boolean;
    children?: ReactNode;
    value?: string;
    onChange?: any;
    ref?: RefObject<HTMLInputElement | null>;
}) {
    const id = text.replace(" ", "-").toLowerCase().trim();

    return (
        <div className="flex flex-col gap-1" key={id}>
            <label htmlFor={id} className="font-semibold text-lg select-none">
                {text}:
            </label>
            {!changeInput && (
                <input
                    type="[0-9]+"
                    id={id}
                    ref={ref}
                    className="input-style"
                    placeholder={placeholder}
                    required
                    value={value}
                    onChange={onChange}
                    onKeyDown={(e) => {
                        if (
                            !/[0-9]/.test(e.key) &&
                            e.key !== "Backspace" &&
                            e.key !== "Delete" &&
                            e.key !== "Shift" &&
                            e.key !== "Control" &&
                            e.key !== "ArrowLeft" &&
                            e.key !== "ArrowRight" &&
                            !(e.ctrlKey && e.key === "a")
                        ) {
                            e.preventDefault();
                        }
                    }}
                />
            )}
            {children}
        </div>
    );
}
