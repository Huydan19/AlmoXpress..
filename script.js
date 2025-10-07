// Sistema de Almoxarifado - JavaScript
class AlmoXpress {
    constructor() {
        this.products = JSON.parse(localStorage.getItem('almoxpress_products')) || [];
        this.stockMovements = JSON.parse(localStorage.getItem('almoxpress_movements')) || [];
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupProductForm();
        this.loadSampleProducts();
        this.displayProducts();
        this.setupEventListeners();
        this.setupSearchFunctionality();
        this.setupStockControl();
        this.setupReports();
        this.updateStockAlerts();
        this.displayStockHistory();
    }

    // Carregar produtos de exemplo
    loadSampleProducts() {
        // Verifica se já existem produtos cadastrados
        if (this.products.length > 0) {
            return; // Não carrega produtos de exemplo se já existirem produtos
        }

        const sampleProducts = [
            {
                id: '1',
                code: 'PAP001',
                name: 'Papel A4 75g',
                description: 'Papel sulfite branco A4, 75g/m², pacote com 500 folhas',
                category: 'escritorio',
                unit: 'pacote',
                price: 18.50,
                quantity: 25,
                supplier: 'Papelaria Central',
                location: 'Prateleira A1',
                createdAt: '15/01/2024'
            },
            {
                id: '2',
                code: 'CAN002',
                name: 'Caneta Esferográfica Azul',
                description: 'Caneta esferográfica azul, ponta média, corpo transparente',
                category: 'escritorio',
                unit: 'unidade',
                price: 2.50,
                quantity: 150,
                supplier: 'Material Escolar Ltda',
                location: 'Gaveta B2',
                createdAt: '15/01/2024'
            },
            {
                id: '3',
                code: 'TEC003',
                name: 'Teclado USB',
                description: 'Teclado USB padrão ABNT2, layout brasileiro, cabo USB',
                category: 'eletronicos',
                unit: 'unidade',
                price: 45.00,
                quantity: 8,
                supplier: 'Tech Solutions',
                location: 'Estante C3',
                createdAt: '16/01/2024'
            },
            {
                id: '4',
                code: 'MON004',
                name: 'Monitor LED 24"',
                description: 'Monitor LED 24 polegadas, Full HD, HDMI/VGA',
                category: 'eletronicos',
                unit: 'unidade',
                price: 350.00,
                quantity: 3,
                supplier: 'Tech Solutions',
                location: 'Estante C1',
                createdAt: '16/01/2024'
            },
            {
                id: '5',
                code: 'DET005',
                name: 'Detergente Neutro 5L',
                description: 'Detergente neutro concentrado, embalagem 5 litros',
                category: 'limpeza',
                unit: 'litro',
                price: 25.00,
                quantity: 12,
                supplier: 'Limpeza Total',
                location: 'Prateleira D2',
                createdAt: '17/01/2024'
            },
            {
                id: '6',
                code: 'PAP006',
                name: 'Papel Higiênico 4 Rolos',
                description: 'Papel higiênico macio, pacote com 4 rolos',
                category: 'limpeza',
                unit: 'pacote',
                price: 8.90,
                quantity: 30,
                supplier: 'Limpeza Total',
                location: 'Prateleira D3',
                createdAt: '17/01/2024'
            },
            {
                id: '7',
                code: 'FER007',
                name: 'Chave de Fenda Phillips',
                description: 'Chave de fenda Phillips, cabo ergonômico, tamanho médio',
                category: 'ferramentas',
                unit: 'unidade',
                price: 12.50,
                quantity: 15,
                supplier: 'Ferramentas Pro',
                location: 'Caixa E1',
                createdAt: '18/01/2024'
            },
            {
                id: '8',
                code: 'FER008',
                name: 'Martelo 500g',
                description: 'Martelo de aço com cabo de madeira, peso 500g',
                category: 'ferramentas',
                unit: 'unidade',
                price: 28.00,
                quantity: 6,
                supplier: 'Ferramentas Pro',
                location: 'Caixa E2',
                createdAt: '18/01/2024'
            },
            {
                id: '9',
                code: 'IMP009',
                name: 'Impressora Laser',
                description: 'Impressora laser monocromática, USB/WiFi, 20 ppm',
                category: 'eletronicos',
                unit: 'unidade',
                price: 450.00,
                quantity: 2,
                supplier: 'Tech Solutions',
                location: 'Estante C2',
                createdAt: '19/01/2024'
            },
            {
                id: '10',
                code: 'TON010',
                name: 'Toner HP 85A',
                description: 'Toner original HP 85A, rendimento 1200 páginas',
                category: 'eletronicos',
                unit: 'unidade',
                price: 180.00,
                quantity: 4,
                supplier: 'Tech Solutions',
                location: 'Gaveta C4',
                createdAt: '19/01/2024'
            },
            {
                id: '11',
                code: 'CAD011',
                name: 'Caderno 200 Folhas',
                description: 'Caderno universitário, 200 folhas, capa dura',
                category: 'escritorio',
                unit: 'unidade',
                price: 15.00,
                quantity: 20,
                supplier: 'Papelaria Central',
                location: 'Prateleira A2',
                createdAt: '20/01/2024'
            },
            {
                id: '12',
                code: 'CAL012',
                name: 'Calculadora Científica',
                description: 'Calculadora científica, 240 funções, display LCD',
                category: 'eletronicos',
                unit: 'unidade',
                price: 65.00,
                quantity: 10,
                supplier: 'Tech Solutions',
                location: 'Gaveta C5',
                createdAt: '20/01/2024'
            },
            {
                id: '13',
                code: 'LIM013',
                name: 'Limpa Vidros 500ml',
                description: 'Limpa vidros concentrado, embalagem 500ml',
                category: 'limpeza',
                unit: 'unidade',
                price: 12.00,
                quantity: 18,
                supplier: 'Limpeza Total',
                location: 'Prateleira D1',
                createdAt: '21/01/2024'
            },
            {
                id: '14',
                code: 'FER014',
                name: 'Alicate Universal',
                description: 'Alicate universal 8", cabo isolado, corte e torção',
                category: 'ferramentas',
                unit: 'unidade',
                price: 35.00,
                quantity: 8,
                supplier: 'Ferramentas Pro',
                location: 'Caixa E3',
                createdAt: '21/01/2024'
            },
            {
                id: '15',
                code: 'OUT015',
                name: 'Fita Adesiva Transparente',
                description: 'Fita adesiva transparente, largura 48mm, 50 metros',
                category: 'outros',
                unit: 'unidade',
                price: 4.50,
                quantity: 25,
                supplier: 'Material Escolar Ltda',
                location: 'Gaveta B3',
                createdAt: '22/01/2024'
            }
        ];

        // Adiciona os produtos de exemplo
        this.products = sampleProducts;
        this.saveProducts();
        
        // Adiciona algumas movimentações de exemplo
        this.loadSampleMovements();
    }

    // Carregar movimentações de exemplo
    loadSampleMovements() {
        if (this.stockMovements.length > 0) {
            return; // Não carrega movimentações se já existirem
        }

        const sampleMovements = [
            {
                id: '1',
                productId: '1',
                productCode: 'PAP001',
                productName: 'Papel A4 75g',
                movementType: 'entrada',
                quantity: 50,
                reason: 'Compra mensal',
                notes: 'Pedido mensal de papelaria',
                timestamp: '15/01/2024 09:30',
                previousQuantity: 0
            },
            {
                id: '2',
                productId: '1',
                productCode: 'PAP001',
                productName: 'Papel A4 75g',
                movementType: 'saida',
                quantity: 25,
                reason: 'Uso interno',
                notes: 'Distribuição para departamentos',
                timestamp: '20/01/2024 14:15',
                previousQuantity: 50
            },
            {
                id: '3',
                productId: '3',
                productCode: 'TEC003',
                productName: 'Teclado USB',
                movementType: 'entrada',
                quantity: 10,
                reason: 'Compra equipamentos',
                notes: 'Renovação de equipamentos de informática',
                timestamp: '16/01/2024 11:00',
                previousQuantity: 0
            },
            {
                id: '4',
                productId: '3',
                productCode: 'TEC003',
                productName: 'Teclado USB',
                movementType: 'saida',
                quantity: 2,
                reason: 'Instalação novos computadores',
                notes: 'Configuração de novos postos de trabalho',
                timestamp: '18/01/2024 16:45',
                previousQuantity: 10
            },
            {
                id: '5',
                productId: '5',
                productCode: 'DET005',
                productName: 'Detergente Neutro 5L',
                movementType: 'entrada',
                quantity: 20,
                reason: 'Compra produtos limpeza',
                notes: 'Estoque trimestral de produtos de limpeza',
                timestamp: '17/01/2024 10:30',
                previousQuantity: 0
            },
            {
                id: '6',
                productId: '5',
                productCode: 'DET005',
                productName: 'Detergente Neutro 5L',
                movementType: 'saida',
                quantity: 8,
                reason: 'Uso diário',
                notes: 'Distribuição para equipe de limpeza',
                timestamp: '25/01/2024 08:00',
                previousQuantity: 20
            },
            {
                id: '7',
                productId: '7',
                productCode: 'FER007',
                productName: 'Chave de Fenda Phillips',
                movementType: 'entrada',
                quantity: 20,
                reason: 'Compra ferramentas',
                notes: 'Kit básico de ferramentas para manutenção',
                timestamp: '18/01/2024 13:20',
                previousQuantity: 0
            },
            {
                id: '8',
                productId: '7',
                productCode: 'FER007',
                productName: 'Chave de Fenda Phillips',
                movementType: 'saida',
                quantity: 5,
                reason: 'Manutenção preventiva',
                notes: 'Ferramentas para equipe de manutenção',
                timestamp: '22/01/2024 09:15',
                previousQuantity: 20
            }
        ];

        this.stockMovements = sampleMovements;
        this.saveStockMovements();
    }

    // Configuração da navegação entre abas
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const tabContents = document.querySelectorAll('.tab-content');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove classe active de todos os links e conteúdos
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Adiciona classe active ao link clicado
                link.classList.add('active');
                
                // Mostra o conteúdo correspondente
                const targetTab = link.getAttribute('data-tab');
                const targetContent = document.getElementById(targetTab);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }

    // Configuração do formulário de produtos
    setupProductForm() {
        const form = document.getElementById('productForm');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addProduct();
        });

        // Validação em tempo real
        this.setupFormValidation();
    }

    // Validação do formulário
    setupFormValidation() {
        const inputs = document.querySelectorAll('#productForm input, #productForm select, #productForm textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });
    }

    // Validação individual de campos
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove classes de erro anteriores
        field.classList.remove('error');
        this.removeErrorMessage(field);

        // Validações específicas por campo
        switch (field.name) {
            case 'productCode':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Código do produto é obrigatório';
                } else if (this.products.some(p => p.code === value)) {
                    isValid = false;
                    errorMessage = 'Código já existe';
                }
                break;
            case 'productName':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Nome do produto é obrigatório';
                } else if (value.length < 3) {
                    isValid = false;
                    errorMessage = 'Nome deve ter pelo menos 3 caracteres';
                }
                break;
            case 'productCategory':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Categoria é obrigatória';
                }
                break;
            case 'productUnit':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Unidade é obrigatória';
                }
                break;
            case 'productPrice':
                if (value && (isNaN(value) || parseFloat(value) < 0)) {
                    isValid = false;
                    errorMessage = 'Preço deve ser um número positivo';
                }
                break;
            case 'productQuantity':
                if (value && (isNaN(value) || parseInt(value) < 0)) {
                    isValid = false;
                    errorMessage = 'Quantidade deve ser um número positivo';
                }
                break;
        }

        if (!isValid) {
            field.classList.add('error');
            this.showErrorMessage(field, errorMessage);
        }

        return isValid;
    }

    // Mostrar mensagem de erro
    showErrorMessage(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#dc3545';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        
        field.parentNode.appendChild(errorDiv);
    }

    // Remover mensagem de erro
    removeErrorMessage(field) {
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    // Adicionar produto
    addProduct() {
        const form = document.getElementById('productForm');
        const formData = new FormData(form);
        
        // Valida todos os campos obrigatórios
        const requiredFields = ['productCode', 'productName', 'productCategory', 'productUnit'];
        let isValid = true;

        requiredFields.forEach(fieldName => {
            const field = document.querySelector(`[name="${fieldName}"]`);
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        if (!isValid) {
            this.showMessage('Por favor, corrija os erros no formulário', 'error');
            return;
        }

        // Cria objeto do produto
        const product = {
            id: Date.now().toString(),
            code: formData.get('productCode').trim(),
            name: formData.get('productName').trim(),
            description: formData.get('productDescription').trim(),
            category: formData.get('productCategory'),
            unit: formData.get('productUnit'),
            price: parseFloat(formData.get('productPrice')) || 0,
            quantity: parseInt(formData.get('productQuantity')) || 0,
            supplier: formData.get('productSupplier').trim(),
            location: formData.get('productLocation').trim(),
            createdAt: new Date().toLocaleDateString('pt-BR')
        };

        // Adiciona produto à lista
        this.products.push(product);
        
        // Salva no localStorage
        this.saveProducts();
        
        // Atualiza a exibição
        this.displayProducts();
        
        // Limpa o formulário
        this.clearForm();
        
        // Mostra mensagem de sucesso
        this.showMessage('Produto cadastrado com sucesso!', 'success');
    }

    // Exibir produtos na tabela
    displayProducts() {
        const productsList = document.getElementById('productsList');
        
        if (this.products.length === 0) {
            productsList.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #666;">
                    <p>Nenhum produto cadastrado ainda.</p>
                    <p>Use o formulário acima para cadastrar o primeiro produto.</p>
                </div>
            `;
            return;
        }

        productsList.innerHTML = this.products.map(product => `
            <div class="product-row">
                <div>${product.code}</div>
                <div>${product.name}</div>
                <div>${this.getCategoryName(product.category)}</div>
                <div>${product.quantity} ${product.unit}</div>
                <div>R$ ${product.price.toFixed(2)}</div>
                <div>
                    <button class="btn btn-small btn-warning" onclick="almoxpress.editProduct('${product.id}')">Editar</button>
                    <button class="btn btn-small btn-danger" onclick="almoxpress.deleteProduct('${product.id}')">Excluir</button>
                </div>
            </div>
        `).join('');
    }

    // Obter nome da categoria
    getCategoryName(category) {
        const categories = {
            'eletronicos': 'Eletrônicos',
            'escritorio': 'Material de Escritório',
            'limpeza': 'Produtos de Limpeza',
            'ferramentas': 'Ferramentas',
            'outros': 'Outros'
        };
        return categories[category] || category;
    }

    // Editar produto
    editProduct(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        // Preenche o formulário com os dados do produto
        document.getElementById('productCode').value = product.code;
        document.getElementById('productName').value = product.name;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productUnit').value = product.unit;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productQuantity').value = product.quantity;
        document.getElementById('productSupplier').value = product.supplier;
        document.getElementById('productLocation').value = product.location;

        // Remove o produto da lista temporariamente para permitir edição do código
        this.editingProductId = productId;
        
        // Scroll para o formulário
        document.getElementById('productForm').scrollIntoView({ behavior: 'smooth' });
        
        this.showMessage('Produto carregado para edição. Modifique os campos e clique em "Cadastrar Produto" para salvar.', 'success');
    }

    // Excluir produto
    deleteProduct(productId) {
        if (confirm('Tem certeza que deseja excluir este produto?')) {
            this.products = this.products.filter(p => p.id !== productId);
            this.saveProducts();
            this.displayProducts();
            this.showMessage('Produto excluído com sucesso!', 'success');
        }
    }

    // Limpar formulário
    clearForm() {
        document.getElementById('productForm').reset();
        this.editingProductId = null;
        
        // Remove classes de erro
        const errorFields = document.querySelectorAll('.error');
        errorFields.forEach(field => field.classList.remove('error'));
        
        // Remove mensagens de erro
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
    }

    // Salvar produtos no localStorage
    saveProducts() {
        localStorage.setItem('almoxpress_products', JSON.stringify(this.products));
    }

    // Mostrar mensagem
    showMessage(message, type = 'success') {
        // Remove mensagens anteriores
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());

        // Cria nova mensagem
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;

        // Insere a mensagem no topo do formulário
        const form = document.getElementById('productForm');
        form.insertBefore(messageDiv, form.firstChild);

        // Remove a mensagem após 5 segundos
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }

    // Configurar event listeners adicionais
    setupEventListeners() {
        // Busca rápida de produtos
        this.setupSearch();
        
        // Atalhos de teclado
        this.setupKeyboardShortcuts();
    }

    // Configurar busca
    setupSearch() {
        // Adiciona campo de busca se necessário
        const productsList = document.querySelector('.products-list');
        if (productsList && !document.getElementById('searchInput')) {
            const searchDiv = document.createElement('div');
            searchDiv.style.marginBottom = '1rem';
            searchDiv.innerHTML = `
                <input type="text" id="searchInput" placeholder="Buscar produtos..." 
                       style="width: 100%; padding: 0.75rem; border: 2px solid #e1e5e9; border-radius: 5px;">
            `;
            productsList.insertBefore(searchDiv, productsList.querySelector('h3').nextSibling);

            const searchInput = document.getElementById('searchInput');
            searchInput.addEventListener('input', (e) => {
                this.filterProducts(e.target.value);
            });
        }
    }

    // Filtrar produtos
    filterProducts(searchTerm) {
        const filteredProducts = this.products.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
        );

        const productsList = document.getElementById('productsList');
        
        if (filteredProducts.length === 0 && searchTerm) {
            productsList.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #666;">
                    <p>Nenhum produto encontrado para "${searchTerm}".</p>
                </div>
            `;
            return;
        }

        if (searchTerm) {
            productsList.innerHTML = filteredProducts.map(product => `
                <div class="product-row">
                    <div>${product.code}</div>
                    <div>${product.name}</div>
                    <div>${this.getCategoryName(product.category)}</div>
                    <div>${product.quantity} ${product.unit}</div>
                    <div>R$ ${product.price.toFixed(2)}</div>
                    <div>
                        <button class="btn btn-small btn-warning" onclick="almoxpress.editProduct('${product.id}')">Editar</button>
                        <button class="btn btn-small btn-danger" onclick="almoxpress.deleteProduct('${product.id}')">Excluir</button>
                    </div>
                </div>
            `).join('');
        } else {
            this.displayProducts();
        }
    }

    // Configurar atalhos de teclado
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl + N para novo produto
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                document.querySelector('[data-tab="products"]').click();
                this.clearForm();
            }
            
            // Escape para limpar formulário
            if (e.key === 'Escape') {
                this.clearForm();
            }
        });
    }

    // Estatísticas do almoxarifado
    getStatistics() {
        const totalProducts = this.products.length;
        const totalValue = this.products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
        const categories = [...new Set(this.products.map(p => p.category))];
        
        return {
            totalProducts,
            totalValue,
            categoriesCount: categories.length
        };
    }

    // ========== FUNCIONALIDADES DE BUSCA RÁPIDA ==========
    setupSearchFunctionality() {
        const searchInput = document.getElementById('quickSearchInput');
        const searchBtn = document.getElementById('quickSearchBtn');
        const categoryFilter = document.getElementById('categoryFilter');
        const stockFilter = document.getElementById('stockFilter');
        const priceFilter = document.getElementById('priceFilter');

        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.performQuickSearch());
        }

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performQuickSearch();
                }
            });
        }

        // Filtros automáticos
        [categoryFilter, stockFilter, priceFilter].forEach(filter => {
            if (filter) {
                filter.addEventListener('change', () => this.performQuickSearch());
            }
        });
    }

    performQuickSearch() {
        const searchTerm = document.getElementById('quickSearchInput')?.value.toLowerCase() || '';
        const categoryFilter = document.getElementById('categoryFilter')?.value || '';
        const stockFilter = document.getElementById('stockFilter')?.value || '';
        const priceFilter = document.getElementById('priceFilter')?.value || '';

        let filteredProducts = this.products;

        // Filtro por termo de busca
        if (searchTerm) {
            filteredProducts = filteredProducts.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.code.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.supplier.toLowerCase().includes(searchTerm)
            );
        }

        // Filtro por categoria
        if (categoryFilter) {
            filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
        }

        // Filtro por estoque
        if (stockFilter) {
            switch (stockFilter) {
                case 'low':
                    filteredProducts = filteredProducts.filter(product => product.quantity <= 5);
                    break;
                case 'out':
                    filteredProducts = filteredProducts.filter(product => product.quantity === 0);
                    break;
                case 'available':
                    filteredProducts = filteredProducts.filter(product => product.quantity > 0);
                    break;
            }
        }

        // Filtro por preço
        if (priceFilter) {
            switch (priceFilter) {
                case '0-10':
                    filteredProducts = filteredProducts.filter(product => product.price >= 0 && product.price <= 10);
                    break;
                case '10-50':
                    filteredProducts = filteredProducts.filter(product => product.price > 10 && product.price <= 50);
                    break;
                case '50-100':
                    filteredProducts = filteredProducts.filter(product => product.price > 50 && product.price <= 100);
                    break;
                case '100+':
                    filteredProducts = filteredProducts.filter(product => product.price > 100);
                    break;
            }
        }

        this.displaySearchResults(filteredProducts);
    }

    displaySearchResults(products) {
        const resultsContainer = document.getElementById('searchResults');
        if (!resultsContainer) return;

        if (products.length === 0) {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <p>Nenhum produto encontrado com os critérios de busca.</p>
                </div>
            `;
            return;
        }

        resultsContainer.innerHTML = `
            <div class="search-results-header">
                <div>Código</div>
                <div>Nome</div>
                <div>Categoria</div>
                <div>Estoque</div>
                <div>Preço</div>
                <div>Ações</div>
            </div>
            ${products.map(product => `
                <div class="search-result-item">
                    <div>${product.code}</div>
                    <div>${product.name}</div>
                    <div>${this.getCategoryName(product.category)}</div>
                    <div>${product.quantity} ${product.unit}</div>
                    <div>R$ ${product.price.toFixed(2)}</div>
                    <div>
                        <button class="btn btn-small btn-warning" onclick="almoxpress.editProduct('${product.id}')">Editar</button>
                        <button class="btn btn-small btn-danger" onclick="almoxpress.deleteProduct('${product.id}')">Excluir</button>
                    </div>
                </div>
            `).join('')}
        `;
    }

    // ========== FUNCIONALIDADES DE CONTROLE DE ESTOQUE ==========
    setupStockControl() {
        const stockForm = document.getElementById('stockMovementForm');
        if (stockForm) {
            stockForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addStockMovement();
            });
        }

        this.updateProductSelect();
    }

    updateProductSelect() {
        const productSelect = document.getElementById('movementProduct');
        if (!productSelect) return;

        productSelect.innerHTML = '<option value="">Selecione um produto</option>';
        this.products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.id;
            option.textContent = `${product.code} - ${product.name} (${product.quantity} ${product.unit})`;
            productSelect.appendChild(option);
        });
    }

    addStockMovement() {
        const productId = document.getElementById('movementProduct').value;
        const movementType = document.getElementById('movementType').value;
        const quantity = parseInt(document.getElementById('movementQuantity').value);
        const reason = document.getElementById('movementReason').value;
        const notes = document.getElementById('movementNotes').value;

        if (!productId || !movementType || !quantity) {
            this.showMessage('Preencha todos os campos obrigatórios', 'error');
            return;
        }

        const product = this.products.find(p => p.id === productId);
        if (!product) {
            this.showMessage('Produto não encontrado', 'error');
            return;
        }

        // Verifica se há estoque suficiente para saída
        if (movementType === 'saida' && product.quantity < quantity) {
            this.showMessage('Estoque insuficiente para esta movimentação', 'error');
            return;
        }

        // Atualiza a quantidade do produto
        if (movementType === 'entrada') {
            product.quantity += quantity;
        } else if (movementType === 'saida') {
            product.quantity -= quantity;
        } else if (movementType === 'ajuste') {
            product.quantity = quantity;
        }

        // Cria registro da movimentação
        const movement = {
            id: Date.now().toString(),
            productId: productId,
            productCode: product.code,
            productName: product.name,
            movementType: movementType,
            quantity: quantity,
            reason: reason,
            notes: notes,
            timestamp: new Date().toLocaleString('pt-BR'),
            previousQuantity: product.quantity - (movementType === 'entrada' ? quantity : movementType === 'saida' ? -quantity : 0)
        };

        this.stockMovements.unshift(movement);
        this.saveStockMovements();
        this.saveProducts();
        this.updateProductSelect();
        this.displayStockHistory();
        this.updateStockAlerts();
        this.clearStockForm();
        this.showMessage('Movimentação registrada com sucesso!', 'success');
    }

    displayStockHistory() {
        const historyContainer = document.getElementById('stockHistory');
        if (!historyContainer) return;

        if (this.stockMovements.length === 0) {
            historyContainer.innerHTML = `
                <div class="no-results">
                    <p>Nenhuma movimentação registrada ainda.</p>
                </div>
            `;
            return;
        }

        historyContainer.innerHTML = `
            <div class="history-header">
                <div>Data/Hora</div>
                <div>Produto</div>
                <div>Tipo</div>
                <div>Quantidade</div>
                <div>Motivo</div>
            </div>
            ${this.stockMovements.slice(0, 50).map(movement => `
                <div class="history-item">
                    <div>${movement.timestamp}</div>
                    <div>${movement.productCode} - ${movement.productName}</div>
                    <div><span class="movement-type ${movement.movementType}">${movement.movementType.toUpperCase()}</span></div>
                    <div>${movement.quantity}</div>
                    <div>${movement.reason || '-'}</div>
                </div>
            `).join('')}
        `;
    }

    updateStockAlerts() {
        const alertsContainer = document.getElementById('stockAlerts');
        if (!alertsContainer) return;

        const lowStockProducts = this.products.filter(p => p.quantity <= 5 && p.quantity > 0);
        const outOfStockProducts = this.products.filter(p => p.quantity === 0);

        let alertsHTML = '';

        if (outOfStockProducts.length > 0) {
            alertsHTML += `
                <div class="alert-item out">
                    <strong>⚠️ Produtos sem estoque (${outOfStockProducts.length})</strong>
                    <ul>
                        ${outOfStockProducts.map(p => `<li>${p.code} - ${p.name}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        if (lowStockProducts.length > 0) {
            alertsHTML += `
                <div class="alert-item low">
                    <strong>⚠️ Estoque baixo (${lowStockProducts.length})</strong>
                    <ul>
                        ${lowStockProducts.map(p => `<li>${p.code} - ${p.name} (${p.quantity} ${p.unit})</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        if (!alertsHTML) {
            alertsHTML = `
                <div class="no-results">
                    <p>✅ Todos os produtos estão com estoque adequado!</p>
                </div>
            `;
        }

        alertsContainer.innerHTML = alertsHTML;
    }

    saveStockMovements() {
        localStorage.setItem('almoxpress_movements', JSON.stringify(this.stockMovements));
    }

    // ========== FUNCIONALIDADES DE RELATÓRIOS ==========
    setupReports() {
        const generateBtn = document.getElementById('generateReportBtn');
        const exportBtn = document.getElementById('exportReportBtn');
        const reportPeriod = document.getElementById('reportPeriod');

        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generateReport());
        }

        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportReport());
        }

        if (reportPeriod) {
            reportPeriod.addEventListener('change', (e) => {
                const customDateRange = document.getElementById('customDateRange');
                if (e.target.value === 'custom') {
                    customDateRange.style.display = 'grid';
                } else {
                    customDateRange.style.display = 'none';
                }
            });
        }
    }

    generateReport() {
        const reportType = document.getElementById('reportType').value;
        const reportPeriod = document.getElementById('reportPeriod').value;
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        let filteredMovements = this.stockMovements;
        let filteredProducts = this.products;

        // Filtro por período
        if (reportPeriod !== 'all') {
            const now = new Date();
            let filterDate;

            switch (reportPeriod) {
                case 'today':
                    filterDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                    break;
                case 'week':
                    filterDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                    break;
                case 'month':
                    filterDate = new Date(now.getFullYear(), now.getMonth(), 1);
                    break;
                case 'custom':
                    if (startDate && endDate) {
                        const start = new Date(startDate);
                        const end = new Date(endDate);
                        filteredMovements = this.stockMovements.filter(m => {
                            const movementDate = new Date(m.timestamp);
                            return movementDate >= start && movementDate <= end;
                        });
                    }
                    break;
            }

            if (filterDate && reportPeriod !== 'custom') {
                filteredMovements = this.stockMovements.filter(m => new Date(m.timestamp) >= filterDate);
            }
        }

        this.displayReport(reportType, filteredProducts, filteredMovements);
        this.generateCharts(reportType, filteredProducts);
    }

    displayReport(type, products, movements) {
        const reportContent = document.getElementById('reportContent');
        const exportBtn = document.getElementById('exportReportBtn');
        
        if (!reportContent) return;

        let reportHTML = '';
        let summary = this.calculateReportSummary(products, movements);

        reportHTML += `
            <div class="report-summary">
                <div class="summary-card">
                    <h4>Total de Produtos</h4>
                    <div class="value">${summary.totalProducts}</div>
                </div>
                <div class="summary-card">
                    <h4>Valor Total</h4>
                    <div class="value">R$ ${summary.totalValue.toFixed(2)}</div>
                </div>
                <div class="summary-card">
                    <h4>Movimentações</h4>
                    <div class="value">${summary.totalMovements}</div>
                </div>
                <div class="summary-card">
                    <h4>Categorias</h4>
                    <div class="value">${summary.categories}</div>
                </div>
            </div>
        `;

        switch (type) {
            case 'inventory':
                reportHTML += this.generateInventoryReport(products);
                break;
            case 'lowStock':
                reportHTML += this.generateLowStockReport(products);
                break;
            case 'movements':
                reportHTML += this.generateMovementsReport(movements);
                break;
            case 'value':
                reportHTML += this.generateValueReport(products);
                break;
            case 'category':
                reportHTML += this.generateCategoryReport(products);
                break;
        }

        reportContent.innerHTML = reportHTML;
        exportBtn.style.display = 'inline-block';
    }

    calculateReportSummary(products, movements) {
        return {
            totalProducts: products.length,
            totalValue: products.reduce((sum, p) => sum + (p.price * p.quantity), 0),
            totalMovements: movements.length,
            categories: [...new Set(products.map(p => p.category))].length
        };
    }

    generateInventoryReport(products) {
        return `
            <div class="report-table">
                <h3>Inventário Geral</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Nome</th>
                            <th>Categoria</th>
                            <th>Quantidade</th>
                            <th>Preço Unit.</th>
                            <th>Valor Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${products.map(p => `
                            <tr>
                                <td>${p.code}</td>
                                <td>${p.name}</td>
                                <td>${this.getCategoryName(p.category)}</td>
                                <td>${p.quantity} ${p.unit}</td>
                                <td>R$ ${p.price.toFixed(2)}</td>
                                <td>R$ ${(p.price * p.quantity).toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    generateLowStockReport(products) {
        const lowStock = products.filter(p => p.quantity <= 5);
        return `
            <div class="report-table">
                <h3>Produtos com Estoque Baixo (≤ 5 unidades)</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Nome</th>
                            <th>Quantidade Atual</th>
                            <th>Preço</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${lowStock.map(p => `
                            <tr>
                                <td>${p.code}</td>
                                <td>${p.name}</td>
                                <td>${p.quantity} ${p.unit}</td>
                                <td>R$ ${p.price.toFixed(2)}</td>
                                <td>${p.quantity === 0 ? 'Sem estoque' : 'Estoque baixo'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    generateMovementsReport(movements) {
        return `
            <div class="report-table">
                <h3>Histórico de Movimentações</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Data/Hora</th>
                            <th>Produto</th>
                            <th>Tipo</th>
                            <th>Quantidade</th>
                            <th>Motivo</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${movements.map(m => `
                            <tr>
                                <td>${m.timestamp}</td>
                                <td>${m.productCode} - ${m.productName}</td>
                                <td><span class="movement-type ${m.movementType}">${m.movementType.toUpperCase()}</span></td>
                                <td>${m.quantity}</td>
                                <td>${m.reason || '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    generateValueReport(products) {
        const categories = [...new Set(products.map(p => p.category))];
        const categoryValues = categories.map(cat => {
            const categoryProducts = products.filter(p => p.category === cat);
            const totalValue = categoryProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
            return { category: cat, value: totalValue };
        }).sort((a, b) => b.value - a.value);

        return `
            <div class="report-table">
                <h3>Valor do Estoque por Categoria</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Categoria</th>
                            <th>Valor Total</th>
                            <th>% do Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${categoryValues.map(cv => {
                            const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
                            const percentage = ((cv.value / totalValue) * 100).toFixed(1);
                            return `
                                <tr>
                                    <td>${this.getCategoryName(cv.category)}</td>
                                    <td>R$ ${cv.value.toFixed(2)}</td>
                                    <td>${percentage}%</td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    generateCategoryReport(products) {
        const categories = [...new Set(products.map(p => p.category))];
        
        return `
            <div class="report-table">
                <h3>Relatório por Categoria</h3>
                ${categories.map(cat => {
                    const categoryProducts = products.filter(p => p.category === cat);
                    const totalQuantity = categoryProducts.reduce((sum, p) => sum + p.quantity, 0);
                    const totalValue = categoryProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
                    
                    return `
                        <div style="margin-bottom: 2rem;">
                            <h4>${this.getCategoryName(cat)}</h4>
                            <p><strong>Produtos:</strong> ${categoryProducts.length} | 
                               <strong>Quantidade Total:</strong> ${totalQuantity} | 
                               <strong>Valor Total:</strong> R$ ${totalValue.toFixed(2)}</p>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    generateCharts(type, products) {
        const chartsContainer = document.getElementById('chartsContainer');
        if (!chartsContainer) return;

        chartsContainer.style.display = 'block';

        const categoryCanvas = document.getElementById('categoryChart');
        const valueCanvas = document.getElementById('valueChart');
        if (!categoryCanvas || !valueCanvas) return;

        // Destrói gráficos anteriores se existirem
        if (this._categoryChartInstance) {
            this._categoryChartInstance.destroy();
        }
        if (this._valueChartInstance) {
            this._valueChartInstance.destroy();
        }

        // Agrupa por categoria
        const categories = [...new Set(products.map(p => p.category))];
        const categoryLabels = categories.map(c => this.getCategoryName(c));
        const productsPerCategory = categories.map(cat => products.filter(p => p.category === cat).length);
        const valuePerCategory = categories.map(cat => products
            .filter(p => p.category === cat)
            .reduce((sum, p) => sum + (p.price * p.quantity), 0));

        // Paleta simples
        const baseColors = [
            '#667eea', '#76b852', '#ff7e67', '#f6c90e', '#36a2eb', '#9966ff', '#ff9f40'
        ];
        const backgroundColors = categories.map((_, i) => baseColors[i % baseColors.length] + '80');
        const borderColors = categories.map((_, i) => baseColors[i % baseColors.length]);

        // Produtos por categoria (barra)
        const ctxCategory = categoryCanvas.getContext('2d');
        this._categoryChartInstance = new Chart(ctxCategory, {
            type: 'bar',
            data: {
                labels: categoryLabels,
                datasets: [{
                    label: 'Produtos',
                    data: productsPerCategory,
                    backgroundColor: backgroundColors,
                    borderColor: borderColors,
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true, ticks: { precision: 0 } }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: { callbacks: { label: (ctx) => `${ctx.parsed.y} produtos` } }
                }
            }
        });

        // Valor do estoque por categoria (pizza)
        const ctxValue = valueCanvas.getContext('2d');
        this._valueChartInstance = new Chart(ctxValue, {
            type: 'doughnut',
            data: {
                labels: categoryLabels,
                datasets: [{
                    label: 'Valor do Estoque (R$)',
                    data: valuePerCategory.map(v => Number(v.toFixed(2))),
                    backgroundColor: backgroundColors,
                    borderColor: borderColors,
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' },
                    tooltip: { callbacks: { label: (ctx) => {
                        const value = ctx.parsed;
                        return `${ctx.label}: R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
                    } } }
                }
            }
        });
    }

    exportReport() {
        const reportContent = document.getElementById('reportContent');
        if (!reportContent) return;

        // Simulação de exportação (em uma implementação real, usaria jsPDF)
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>Relatório AlmoXpress</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                        th { background-color: #f2f2f2; }
                        .summary-card { display: inline-block; margin: 10px; padding: 15px; border: 1px solid #ddd; }
                    </style>
                </head>
                <body>
                    <h1>Relatório AlmoXpress</h1>
                    <p>Gerado em: ${new Date().toLocaleString('pt-BR')}</p>
                    ${reportContent.innerHTML}
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }
}

// Função global para limpar formulário (chamada pelo botão)
function clearForm() {
    if (window.almoxpress) {
        window.almoxpress.clearForm();
    }
}

// Função global para limpar formulário de estoque
function clearStockForm() {
    if (window.almoxpress) {
        document.getElementById('stockMovementForm').reset();
    }
}

// Inicializar aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    window.almoxpress = new AlmoXpress();
    
    // Adiciona informações de estatísticas na página inicial
    setTimeout(() => {
        const stats = window.almoxpress.getStatistics();
        const heroSection = document.querySelector('.hero');
        
        if (stats.totalProducts > 0) {
            const statsDiv = document.createElement('div');
            statsDiv.style.cssText = `
                background: white;
                padding: 1.5rem;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                margin-top: 2rem;
                text-align: center;
            `;
            statsDiv.innerHTML = `
                <h3 style="color: #667eea; margin-bottom: 1rem;">Estatísticas do Almoxarifado</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                    <div>
                        <strong>${stats.totalProducts}</strong><br>
                        <small>Produtos Cadastrados</small>
                    </div>
                    <div>
                        <strong>R$ ${stats.totalValue.toFixed(2)}</strong><br>
                        <small>Valor Total</small>
                    </div>
                    <div>
                        <strong>${stats.categoriesCount}</strong><br>
                        <small>Categorias</small>
                    </div>
                </div>
            `;
            heroSection.appendChild(statsDiv);
        }
    }, 1000);

    // Atualiza ano atual no footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// Adiciona estilos para campos com erro
const style = document.createElement('style');
style.textContent = `
    .error {
        border-color: #dc3545 !important;
        box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
    }
    
    .error-message {
        color: #dc3545;
        font-size: 0.875rem;
        margin-top: 0.25rem;
    }
`;
document.head.appendChild(style);
