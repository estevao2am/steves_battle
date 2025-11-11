import React from 'react'
import { Button } from '@components';
import { render } from '../../../test/test-utils';

describe('<Button/>', ()=> {
    test('the component rendered',()=> {
        render(
        <Button title='button title'/>

    )
    })
})