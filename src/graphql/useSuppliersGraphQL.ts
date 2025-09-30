import { gql, useQuery } from '@apollo/client';


export const GET_SUPPLIERS = gql`
  query GetSuppliers {
    suppliers {
      documentNumber
      name
      taxCondition
      addressesDetail {
        addressTypeDisplay
        address {
          rawAddress
          townDetail {
            city {
              name
            }
          }
        }
      }
      isActive
    }
  }
`;

export const useSuppliersGraphQL = () => {
  const { data, loading, error, refetch } = useQuery(GET_SUPPLIERS, {
    fetchPolicy: "network-only",
  });

  return {
    suppliers: data?.suppliers || [],
    loading,
    error,
    refetch,
  };
};
