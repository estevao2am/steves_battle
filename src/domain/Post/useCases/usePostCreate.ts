import {useMutation, useQueryClient} from '@tanstack/react-query';

import {postService} from '../postService';
import {Post} from '../postTypes';
import { MutationOptions } from '../../../infra/hooks/useMutation';
import { ImageForUpload } from '../../../services/multimedia/multimediaType';
import { QueryKeys } from '../../../infra/infraTypes';
import { multimediaService } from '../../../services/multimedia/multimediaService';

export function usePostCreate(options?: MutationOptions<Post>) {
  const queryClient = useQueryClient();

  const {mutate, isPending, isError} = useMutation<
    Post,
    unknown,
    {text: string; imageCover: ImageForUpload}
  >({
    mutationFn: ({text, imageCover}) =>
      postService.createPost(text, imageCover),
    onSuccess: post => {
      queryClient.invalidateQueries({queryKey: [QueryKeys.PostList]}); // atualizando a lista do feed quando for publicado um post 
      // passando a chave dsta mesma tela
      if (options?.onSuccess) {
        options.onSuccess(post);
      }
    },
    onError: () => {
      if (options?.onError) {
        options.onError(options?.errorMessage || 'erro ao criar post');
      }
    },
  });

  async function createPost({
    description,
    imageUri,
  }: {
    description: string;
    imageUri: string;
  }) {
    const imageCover = await multimediaService.prepareImageForUpload(imageUri);
    mutate({text: description, imageCover});
  }

  return {
    isPending,
    isError,
    createPost,
  };
}