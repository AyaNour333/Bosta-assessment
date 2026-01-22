import Heading from "../../components/common/Heading"
import Input from "../../components/common/Input"
import LottieHandler from "../../components/common/LottieHandler"
import { useAddProduct } from "../../hooks/useAddProduct"

function AddProduct() {
    const {
        categories,
        showSuccess,
        loading,
        error,
        formData,
        handleChange,
        handleSubmitProduct
    } = useAddProduct()
    return (
        <div className="container mx-auto px-12 my-20">
            <Heading title="Add New Product"/>
            <div className="bg-[#F3F3F3] rounded-xl p-10 max-w-2xl mx-auto mt-4 shadow-sm">
                {error && (
                <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 flex items-center justify-between">
                    <LottieHandler type="error" message={error}/>
                </div>
                )}
                {showSuccess&& 
                <div className="mb-4 p-4 bg-green-100 border-l-4 border-green-500 text-green-800 rounded shadow-md animate-bounce-short">
                    <LottieHandler type="success" message="Your product has been created successfully"/>
                </div>
                }
                <form onSubmit={handleSubmitProduct}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <Input
                    label="Product Title" 
                    type="text" 
                    name="title"
                    onChange={handleChange}
                    required
                    value={formData.title}
                    placeholder="Enter product title"
                    />
                    <Input 
                    label="Price" 
                    name="price"
                    type="number" 
                    placeholder="0.00" 
                    onChange={handleChange}
                    required
                    value={formData.price}
                    />
                </div>
                <Input
                    label="Description" 
                    type="textarea"
                    placeholder="Enter product title"
                    onChange={handleChange}
                    name="description"
                    required
                    value={formData.description}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-gray-700">Category</label>
                        <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white shadow-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all"
                        onChange={handleChange}
                        name="category"
                        required
                        value={formData.category}
                        >
                            <option value="">Select Category</option>
                            {categories?.map(cat => (
                                <option key={cat} value={cat} className="capitalize">{cat}</option>
                            ))}
                        </select>
                    </div>
                    <Input 
                    label="Image URL" 
                    type="text" 
                    name="image"
                    onChange={handleChange}
                    required
                    value={formData.image}
                    placeholder="https://link-to-image.com" 
                    />
                </div>
                <button 
                    type="submit"
                    disabled={loading === "pending"} 
                    className={`w-1/3 block ml-auto mt-6 font-bold py-3 rounded-lg transition-all
                        ${loading === "pending" 
                            ? "bg-gray-400 cursor-not-allowed scale-95" 
                            : "bg-gray-800 hover:bg-gray-700 text-white active:scale-95"
                        }
                    `}
                >
                    {loading === "pending" ? (
                        <div className="flex items-center justify-center gap-2">
                            <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
                            Saving...
                        </div>
                    ) : (
                        "Save Product"
                    )}
                </button>
                </form>
            </div>
        </div>
    )
}

export default AddProduct