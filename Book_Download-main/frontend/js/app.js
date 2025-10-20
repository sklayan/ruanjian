// Vue主应用
new Vue({
    el: '#app',
    data: {
        isLoggedIn: false,
        username: '',
        showLoginModal: false,
        showRegisterModal: false,
        searchType: 'title',
        searchKeyword: '',
        searchResults: [],
        selectedBook: null,
        recommendedBooks: sampleBooks
    },
    methods: {
    async login(credentials) {
        try {
            const response = await fetch('http://120.26.16.9:8080/api/login.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(credentials)
            });
            
            const result = await response.json();
            if (result.success) {
                this.isLoggedIn = true;
                this.username = result.username;
                this.showLoginModal = false;
                alert('登录成功！');
                
                // 保存到本地存储
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', result.username);
            } else {
                alert(result.message);
            }
        } catch (error) {
            console.error('登录错误:', error);
            alert('登录失败，请检查网络连接');
        }
    },

    async register(credentials) {
        try {
            const response = await fetch('http://你的服务器地址/api/register.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(credentials)
            });
            
            const result = await response.json();
            if (result.success) {
                this.isLoggedIn = true;
                this.username = result.username;
                this.showRegisterModal = false;
                alert('注册成功！');
                
                // 保存到本地存储
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', result.username);
            } else {
                alert(result.message);
            }
        } catch (error) {
            console.error('注册错误:', error);
            alert('注册失败，请检查网络连接');
        }
    },

    logout() {
        this.isLoggedIn = false;
        this.username = '';
        this.selectedBook = null;
        this.searchResults = [];
        
        // 清除本地存储
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        
        alert('已退出登录');
    }
},
        search() {
            if (!this.searchKeyword.trim()) {
                alert('请输入搜索关键词');
                return;
            }
            
            // 模拟搜索
            this.searchResults = this.recommendedBooks.filter(book => {
                const keyword = this.searchKeyword.toLowerCase();
                if (this.searchType === 'title') {
                    return book.title.toLowerCase().includes(keyword);
                } else if (this.searchType === 'author') {
                    return book.author.toLowerCase().includes(keyword);
                }
                return false;
            });
            
            this.selectedBook = null;
            
            if (this.searchResults.length === 0) {
                alert('未找到相关书籍');
            }
        },
        selectBook(book) {
            this.selectedBook = book;
            this.searchResults = [];
        },
        downloadBook(url) {
            if (this.isLoggedIn) {
                alert(`开始下载: ${url}`);
                // 在实际应用中，这里会触发文件下载
            } else {
                alert('请先登录');
            }
        }
    }
,);