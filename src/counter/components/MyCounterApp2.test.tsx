import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import MyCounterApp from "./MyCounterApp";

const handleAddMock = vi.fn();
const handleSubstractMock = vi.fn();
const handleResetMock = vi.fn();
vi.mock('./hooks/useCounter',() => ({
    useCounter: () => ({
        counter:40,
        handleAdd: handleAddMock,
        handleReset: handleResetMock,
        handleSubtract: handleSubstractMock
    })
}))

describe('MyCounterApp',() => {
    test('should rneder the component',() =>{
        render(<MyCounterApp></MyCounterApp>)
        expect(screen.getByRole('heading',{level:1}).innerHTML).toContain(`Counter: 40`)
        expect(screen.getByRole('button',{name:'+1'})).toBeDefined();
        expect(screen.getByRole('button',{name:'-1'})).toBeDefined();
        expect(screen.getByRole('button',{name:'RESET'})).toBeDefined();
    })

      test('should call handleFuncions if button is clciked',() =>{
        render(<MyCounterApp></MyCounterApp>)
        const button = screen.getByRole('button', {name:'+1'});
        fireEvent.click(button);

        expect(handleAddMock).toHaveBeenCalled();
        expect(handleAddMock).toHaveBeenCalledTimes(1);
        expect(handleResetMock).not.toHaveBeenCalled();
        expect(handleSubstractMock).not.toHaveBeenCalled();
    })
})