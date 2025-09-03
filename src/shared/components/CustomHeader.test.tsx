import { describe, expect, test } from "vitest";
import CustomHeader from "./CustomHeader";
import { render, screen } from "@testing-library/react";

describe('CustomHeader', () => {  
    const title:string = "Test Title";
    test('should render the title correctly',() => {
        const {container} = render(<CustomHeader title={title}/>)

        expect(screen.getByText(title)).toBeDefined()

    })

    test('should render the description correctly',() => {
        
        const description:string = "Test Description";
        const {container} = render(<CustomHeader title={title} description={description}/>)

        expect(screen.getByText(description)).toBeDefined();
        expect(screen.getByRole('paragraph')).toBeDefined();
        expect(screen.getByRole('paragraph').innerHTML).toBe(description);
    })

    test('should not render the description when it is not provided', () => {
        
        
        const {container} = render(<CustomHeader title={title}/>)

        const p = container.querySelector('p');
        expect(p).toBeNull();
    })
 }) 
    