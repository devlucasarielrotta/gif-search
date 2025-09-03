import {describe,test,expect} from 'vitest';
import {render} from '@testing-library/react';
import GifsApp from './GifsApp';


describe('gifsapp',() => {
    test('should render componente ok', () => {
        const {container} = render(<GifsApp/>);
        expect(container).toMatchSnapshot();
    })
})