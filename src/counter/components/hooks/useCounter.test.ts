import { beforeEach, describe, expect, test } from "vitest";
import { act, render, renderHook } from "@testing-library/react";
import { useCounter } from "./useCounter";

describe('useCounter', () => {
    // let resultx;

    const initialValue = 20
    const { result } = renderHook(() => useCounter())
    // beforeEach(() => {
    //     const {result:hookValue} = renderHook(() => useCounter())
    //     resultx = hookValue
    // })
    test('should initialize with default value of 10', () => {
        expect(result.current.counter).toBe(10)
    })

    test('should initialize with default value of 20', () => {
        const { result } = renderHook(() => useCounter(initialValue))
        expect(result.current.counter).toBe(initialValue)
    })

    test('Should increment counter when handleAdd is called', () => {

        const { result } = renderHook(() => useCounter())
        act(() => {
            result.current.handleAdd()
        })
        expect(result.current.counter).toBe(11)

    })

     test('Should increment counter when handleAdd is called', () => {

        const { result } = renderHook(() => useCounter())
        act(() => {
            result.current.handleSubtract()
        })
        expect(result.current.counter).toBe(9)

    })

     test('Should increment counter when handleAdd is called', () => {

        const { result } = renderHook(() => useCounter(initialValue))
        act(() => {
            result.current.handleAdd()
            
        })
        expect(result.current.counter).toBe(initialValue+1)
          act(() => {
            result.current.reset()
            
        })
        expect(result.current.counter).toBe(initialValue)

    })

})