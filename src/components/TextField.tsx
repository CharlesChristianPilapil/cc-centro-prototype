import type { ComponentProps } from "react"
import { Label } from "./ui/label"
import { Input } from "./ui/input";

interface Props extends ComponentProps<"input"> {
    label?: string;
};

const TextField = ({ label, ...props}: Props) => {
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
            <Input id={props.name} {...props} />
        </div>
    );
};

export default TextField;