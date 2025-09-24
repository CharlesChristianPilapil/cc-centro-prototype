import type { ComponentProps } from "react";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

interface Props extends ComponentProps<"textarea"> {
    label?: string;
};

const TextAreaField = ({ label, ...props }: Props) => {
    return (
        <div className="space-y-2">
            {label && (
                <Label htmlFor={props.name} className="w-fit cursor-pointer">
                    {label}
                    {props.required && (
                        <span className="text-red-500">*</span>
                    )}
                </Label>
            )}
            <Textarea id={props.name} {...props} />
        </div>
    );
};

export default TextAreaField;