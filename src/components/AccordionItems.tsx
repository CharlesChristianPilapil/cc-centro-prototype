import { 
    Accordion, 
    AccordionItem, 
    AccordionContent, 
    AccordionTrigger 
} from "./ui/accordion"
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

interface Item {
    value: string;
    label: string;
    description: string;
}

interface Props {
    accordionList: Item[];
}

const Item = (props: Item) => {

    const itemRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;

        gsap.registerPlugin(ScrollTrigger);
    
        if (itemRef.current) {
            gsap.fromTo(
                itemRef.current,
                { opacity: 0},
                {
                    opacity: 1,
                    duration: 0.6,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: itemRef.current,
                        start: "top 90%",
                        toggleActions: "play reverse play reverse",
                    },
                }
            );
        }
    }, []);

    return (
        <AccordionItem ref={itemRef} value={props.value}>
            <AccordionTrigger className="cursor-pointer">
                {props.label}
            </AccordionTrigger>
            <AccordionContent>
                {props.description}
            </AccordionContent>
        </AccordionItem>
    )
}

const AccordionItems = ({ accordionList }: Props) => {
    return (
        <Accordion 
            type="single" 
            collapsible 
            className="max-w-[592px] mx-auto px-4" 
            defaultValue={accordionList[0].value}
        >
            {accordionList.map((item) => <Item key={item.value} {...item} />)}
        </Accordion>
    );
};

export default AccordionItems;