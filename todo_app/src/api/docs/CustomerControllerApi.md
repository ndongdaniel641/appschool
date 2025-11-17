# CustomerControllerApi

All URIs are relative to *http://localhost:8088*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**deleteCustomer**](#deletecustomer) | **DELETE** /customers/{id} | |
|[**getAllCustomers**](#getallcustomers) | **GET** /customers | |
|[**getCustomerById**](#getcustomerbyid) | **GET** /customers/{id} | |
|[**saveCustomer**](#savecustomer) | **POST** /customers | |

# **deleteCustomer**
> deleteCustomer()


### Example

```typescript
import {
    CustomerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CustomerControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteCustomer(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getAllCustomers**
> Array<Customer> getAllCustomers()


### Example

```typescript
import {
    CustomerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CustomerControllerApi(configuration);

const { status, data } = await apiInstance.getAllCustomers();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<Customer>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getCustomerById**
> Customer getCustomerById()


### Example

```typescript
import {
    CustomerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CustomerControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getCustomerById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Customer**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveCustomer**
> Customer saveCustomer(customer)


### Example

```typescript
import {
    CustomerControllerApi,
    Configuration,
    Customer
} from './api';

const configuration = new Configuration();
const apiInstance = new CustomerControllerApi(configuration);

let customer: Customer; //

const { status, data } = await apiInstance.saveCustomer(
    customer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **customer** | **Customer**|  | |


### Return type

**Customer**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

