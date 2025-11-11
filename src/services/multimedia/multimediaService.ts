import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import * as ImageManipulator from "expo-image-manipulator";
import { ImageForUpload, PhotoListPaginated } from "./multimediaType";

/**
 * Lê as fotos da galeria (CameraRoll)
 */
async function getPhotos(cursor?: string): Promise<PhotoListPaginated> {
  try {
    const params: any = { first: 12, assetType: "Photos" };
    if (cursor) params.after = cursor; // iOS falha se enviar string vazia

    const photoPage = await CameraRoll.getPhotos(params);

    const photoList = photoPage.edges.map((edge) => edge.node.image.uri);

    return {
      photoList,
      cursor: photoPage.page_info?.end_cursor ?? undefined,
      hasNextPage: !!photoPage.page_info?.has_next_page,
    };
  } catch (error) {
    console.error("Erro ao carregar fotos:", error);
    return { photoList: [], cursor: undefined, hasNextPage: false };
  }
}

/**
 * Manipula e devolve apenas a URI tratada (redimensionada/comprimida)
 */
async function prepareImageUri(
  imageUri: string,
  options?: { maxWidth?: number; compress?: number }
): Promise<string> {
  try {
    const manipulated = await ImageManipulator.manipulateAsync(
      imageUri,
      [{ resize: { width: options?.maxWidth ?? 1080 } }],
      {
        compress: options?.compress ?? 0.5,
        format: ImageManipulator.SaveFormat.JPEG,
      }
    );
    return manipulated.uri;
  } catch (error) {
    console.error("Erro ao manipular imagem:", error);
    return imageUri; // fallback — devolve original se falhar
  }
}

/**
 * Prepara a imagem para upload (resize + compress + tipo)
 */
async function prepareImageForUpload(imageUri: string): Promise<ImageForUpload> {
  try {
    const optimizedUri = await prepareImageUri(imageUri);

    return {
      uri: optimizedUri,
      name: `photo_${Date.now()}.jpg`,
      type: "image/jpeg",
    };
  } catch (error) {
    console.error("Erro ao preparar imagem para upload:", error);
    return {
      uri: imageUri,
      name: `photo_${Date.now()}.png`,
      type: "image/png",
    };
  }
}

/**
 * Exporta o serviço multimédia completo
 */
export const multimediaService = {
  getPhotos,
  prepareImageUri,
  prepareImageForUpload,
};
