import { act } from "react";
import { describe, expect, test, vi } from "vitest";
import { useGifs } from "./useGifs";
import { renderHook } from "@testing-library/react";
import * as gifActions from "../actions/get-gifs-by-query.action";


describe('UseGifs',() => {
     
    test('should return defualt values and methods', () => {
        const { result } = renderHook(() => useGifs())
        expect(result.current.gifs).toStrictEqual([])
        expect(result.current.previousTerms.length).toBe(0)
        expect(result.current.handleSearch).toBeDefined()
        expect(result.current.handleTermClicked).toBeDefined()
        
        // expect(result.current.gifs).toBe([])
        // expect(result.current.gifs).toBe([])
    })

    test('should returen a list of gifs', async () => {
        const { result } = renderHook(() => useGifs())
        
        await act(async () => {
            await result.current.handleSearch('goku');
        })

        expect(result.current.gifs.length).toBe(10)
    })

     test('should returen a list of gifs when handleTermClicked is called', async () => {
        const { result } = renderHook(() => useGifs())
        
        await act(async () => {
            await result.current.handleTermClicked('goku');
        })

        expect(result.current.gifs.length).toBe(10)
    })

    test('should return a list of gifs from cache', async() => {
        const { result } = renderHook(() => useGifs())
        
        await act(async () => {
            await result.current.handleSearch('goku');
        })

        expect(result.current.gifs.length).toBe(10)
        vi.spyOn(gifActions,'getGifsByQuery')
            .mockRejectedValue(new Error ('Esto es un error'));

        await act(async () => {
            await result.current.handleSearch('goku');
        })
        expect(result.current.gifs.length).toBe(10);
    })

    test('should return no more than 8 previus terms', async() => {
        const { result } = renderHook(() => useGifs())
          vi.spyOn(gifActions,'getGifsByQuery')
            .mockResolvedValue([]);

        await act( async () => {
            await result.current.handleSearch('goku1')
        })
         await act( async () => {
            await result.current.handleSearch('goku2')
        })
         await act( async () => {
            await result.current.handleSearch('goku3')
        })
         await act( async () => {
            await result.current.handleSearch('goku4')
        })
         await act( async () => {
            await result.current.handleSearch('goku5')
        })
         await act( async () => {
            await result.current.handleSearch('goku6')
        })
         await act( async () => {
            await result.current.handleSearch('goku7')
        })
         await act( async () => {
            await result.current.handleSearch('goku8')
        })
         await act( async () => {
            await result.current.handleSearch('goku9')
        })
             await act( async () => {
            await result.current.handleSearch('goku10')
        })
        expect(result.current.previousTerms.length).toBe(9);
        console.log(result.current.previousTerms)

    })
})