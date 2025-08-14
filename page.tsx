"use client"

import * as React from "react"
import { useForm, Controller } from "react-hook-form"
import { Check, ChevronsUpDown, CircleX } from "lucide-react"

// import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"


const frameworks = [
    { value: "next.js", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt.js", label: "Nuxt.js" },
    { value: "remix", label: "Remix" },
    { value: "astro", label: "Astro" },
]

type MultiSelectProps = {
    value: string[]
    onChange: (value: string[]) => void
    options: { value: string; label: string }[]
    placeholder?: string
}

export default function MultiSelect({ value = [], onChange, options, placeholder = "Select..." }: MultiSelectProps) {
    const [open, setOpen] = React.useState(false)
    const [commandInputValue, setCommandInputValue] = React.useState("")

    const selectedLabels = options
        .filter((option) => value.includes(option.value))
        .map((option) => option)
    // .join(", ")

    const handleSelect = (selectedValue: string) => {
        if (value.includes(selectedValue)) {
            onChange(value.filter((v) => v !== selectedValue))
        } else {
            onChange([...value, selectedValue])
        }
        setCommandInputValue("")
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="justify-between"
                    type="button"
                >
                    {placeholder}
                    <ChevronsUpDown className="opacity-50" />
                </Button>
            </PopoverTrigger>
            <div className="flex flex-col gap-2">
                {
                    selectedLabels.map(item =>
                    (
                        <div className="flex gap-2">
                            <CircleX onClick={() => handleSelect(item.value)} />{item.label}

                        </div>
                    )
                    )
                }
            </div>
            <PopoverContent className="w-[250px] p-0">
                <Command>
                    <CommandInput
                        value={commandInputValue}
                        onValueChange={setCommandInputValue}
                        placeholder="Type to filter..."
                        className="h-9"
                    />
                    <CommandList>
                        <CommandEmpty>No option found.</CommandEmpty>
                        <CommandGroup>
                            {options.map((option) => (
                                <CommandItem
                                    key={option.value}
                                    value={option.value}
                                    onSelect={() => handleSelect(option.value)}
                                >
                                    {option.label}
                                    <Check
                                        className={
                                            `${value.includes(option.value) ? "opacity-100" : "opacity-0"} ml-auto`
                                        }
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}


// export default function MultiselectFormDemo() {
//     const { control, handleSubmit } = useForm({
//         defaultValues: {
//             frameworks: [] as string[],
//         },
//     })

//     const onSubmit = (data: any) => {
//         console.log("Form submitted:", data)
//     }

//     return (
//         <form onSubmit={handleSubmit(onSubmit)}>
//             <Controller
//                 control={control}
//                 name="frameworks"
//                 render={({ field: { value, onChange } }) => (
//                     <MultiSelect
//                         value={value || []}
//                         onChange={onChange}
//                         options={frameworks}
//                         placeholder="Select framework(s)..."
//                     />
//                 )}
//             />
//             <div className="mt-4">
//                 <Button type="submit">Submit</Button>
//             </div>
//         </form>
//     )
// }