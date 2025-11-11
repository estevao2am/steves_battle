import {useEffect, useState} from 'react';
import {Platform, PermissionsAndroid} from 'react-native';

import {useInfiniteQuery} from '@tanstack/react-query';

import {multimediaService} from './multimediaService';
import { QueryKeys } from '../../infra/infraTypes';

export function useMultimediaGetPhoto(
  hasPermission: boolean,
  onInitialLoad?: (imageUri: string) => void,
) {
  const [list, setList] = useState<string[]>([]);

const query = useInfiniteQuery({
  queryKey: [QueryKeys.CameraRollList],
  queryFn: ({ pageParam }) =>
    multimediaService.getPhotos(pageParam || undefined), // ✅ evita enviar ''
  getNextPageParam: ({ cursor }) => cursor,
  enabled: hasPermission,
  initialPageParam: '', // pode manter
});


function fetchNextPage() {
  if(hasPermission)
{
    query.fetchNextPage()
}}

  useEffect(() => {
    if (query.data) {
      const newList = query.data.pages.reduce<string[]>((prev, curr) => {
        return [...prev, ...curr.photoList];
      }, []);
      setList(newList);

      if (query.data.pages.length === 1 && onInitialLoad) {
        onInitialLoad(newList[0]);
      }
    }
 
  }, [onInitialLoad, query.data]);

  return {
    PhotoList: list,
    hasNextPage: query.hasNextPage,
    fetchNextPage,
  };
}
