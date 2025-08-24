import React, { useState, useEffect } from 'react'
import Dashboard from './componenets/Dashboard'
import Sidebar from './componenets/Sidebar'
import Header from './componenets/Header'
import ProductForm from './componenets/ProductForm'
import ProductTable from './componenets/ProductTable'
import AdminLogin from './componenets/AdminLogin'
import { getAllProducts, addProduct, updateProduct, deleteProduct } from './firebase/productService'

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [showProductForm, setShowProductForm] = useState(false)

  // Check if user is already authenticated
  useEffect(() => {
    const adminAuth = localStorage.getItem('adminAuth')
    if (adminAuth === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  // Fetch products when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts()
    }
  }, [isAuthenticated])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const productsData = await getAllProducts()
      setProducts(productsData)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setActiveTab('dashboard')
  }

  const handleAddProduct = async (productData) => {
    try {
      setLoading(true)
      await addProduct(productData)
      fetchProducts()
      // Keep the form visible if we're still on the add-product tab
      if (activeTab !== 'add-product') {
        setShowProductForm(false)
      }
      // Show success message or notification here if needed
    } catch (error) {
      console.error('Error adding product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateProduct = async (productData) => {
    try {
      setLoading(true)
      await updateProduct(editingProduct.id, productData)
      fetchProducts()
      setEditingProduct(null)
      setShowProductForm(false)
    } catch (error) {
      console.error('Error updating product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProduct = async (productId) => {
    try {
      setLoading(true)
      await deleteProduct(productId)
      fetchProducts()
    } catch (error) {
      console.error('Error deleting product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEditProduct = (product) => {
    setEditingProduct(product)
    setShowProductForm(true)
    setActiveTab('add-product')
  }

  const handleSaveProduct = (productData) => {
    if (editingProduct) {
      handleUpdateProduct(productData)
    } else {
      handleAddProduct(productData)
    }
  }

  const handleCancelEdit = () => {
    setEditingProduct(null)
    setShowProductForm(false)
    setActiveTab('all-products')
  }

  // Handle menu item clicks
  useEffect(() => {
    if (activeTab === 'add-product') {
      setShowProductForm(true)
    } else {
      setShowProductForm(false)
      setEditingProduct(null)
    }
  }, [activeTab])

  // Render login screen if not authenticated
  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />
  }

  // Render main application
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMobileOpen={isMobileOpen} 
        setIsMobileOpen={setIsMobileOpen} 
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          onLogout={handleLogout} 
          isMobileOpen={isMobileOpen} 
          setIsMobileOpen={setIsMobileOpen} 
        />
        
        <main className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <Dashboard onAddProduct={() => {
              setEditingProduct(null);
              setShowProductForm(true);
              setActiveTab('add-product');
            }} />
          )}
          
          {activeTab === 'all-products' && (
            <div className="p-6">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">All Products</h2>
                <p className="text-gray-600">Manage your product inventory</p>
              </div>
              <ProductTable 
                products={products}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
                loading={loading}
              />
            </div>
          )}
          
          {activeTab === 'latest-products' && (
            <div className="p-6">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Latest Products</h2>
                <p className="text-gray-600">View and manage your latest products</p>
              </div>
              <ProductTable 
                products={Array.isArray(products) ? products.filter(p => p.category === 'latest') : []}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
                loading={loading}
              />
            </div>
          )}
          
          {activeTab === 'discounted-products' && (
            <div className="p-6">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Discounted Products</h2>
                <p className="text-gray-600">View and manage your discounted products</p>
              </div>
              <ProductTable 
                products={Array.isArray(products) ? products.filter(p => p.category === 'discounted') : []}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
                loading={loading}
              />
            </div>
          )}
          
          {showProductForm && (
            <ProductForm 
              product={editingProduct}
              onSave={handleSaveProduct}
              onCancel={handleCancelEdit}
              loading={loading}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App