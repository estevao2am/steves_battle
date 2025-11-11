import { stringUtils } from "../stringsUtils"

describe('stringUtils', () => {

    describe('capitalizeFirstLetter ',() =>{
        it('should capitalize the first letter of each word' ,() => {
            expect(stringUtils.capitalizeFirstLetter('Ana maria')).toBe('Ana Maria')
            expect(stringUtils.capitalizeFirstLetter('ANA MARIA')).toBe('Ana Maria')
            expect(stringUtils.capitalizeFirstLetter('maria')).toBe('Maria')
            expect(stringUtils.capitalizeFirstLetter('ana maria')).toBe('Ana Maria')
        })

        it('should remove leading/trailing space', () => {
            expect(stringUtils.capitalizeFirstLetter(' Ana maria')).toBe('Ana Maria')
            expect(stringUtils.capitalizeFirstLetter('Ana Maria ')).toBe('Ana Maria')
        })
    })
})