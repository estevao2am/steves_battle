

// convert dados da paginação do formato que vem da api para uma estrutura da nossa aplicação

import { MetaDataPage, Page } from "..//types/Pages";
import { MetaDataPageAPI, PageAPI } from "./apiTypes";

function toMetaDataPage(meta:MetaDataPageAPI):MetaDataPage {
    return {
        total:meta.total,
        perPage:meta.per_page,
        currentPage:meta.current_page,
        lastPage:meta.last_page,
        firstPage:meta.first_page,
        hasNextPage:!!meta.next_page_url,
        hasPreviousPage: !!meta.previous_page_url
    }

}

// Converter listas em paginação
//ApiType : retorna as propriedades da api
// ModelType : O serviço convertido
function toPageModel<ApiType, ModelType>(
    page:PageAPI<ApiType>,
    adapterToModel:(api:ApiType) => ModelType ):Page<ModelType>{
    return {
        meta: toMetaDataPage(page.meta),
        data:page.data.map(adapterToModel)
    }
}



export const apiAdapter = {
    toMetaDataPage,
    toPageModel
}