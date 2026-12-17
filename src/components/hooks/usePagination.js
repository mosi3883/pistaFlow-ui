import { useState } from 'react';

export function usePagination(props) {
  const { data, perPage } = props;
  const [page, setPage] = useState(1);

  const pageData = data?.slice((page - 1) * perPage, page * perPage);
  return { page, setPage, pageData };
}
