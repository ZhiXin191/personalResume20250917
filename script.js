const { createApp, ref, onMounted, onUnmounted, reactive } = Vue;

createApp({
    setup() {
        // 响应式数据
        const isLoaded = ref(false);
        const avatarHover = ref(false);
        const skillsVisible = ref(false);
        const hobbiesVisible = ref(false);
        const expectationsVisible = ref(false);
        const traitsVisible = ref(false);
        const showScrollTop = ref(false);
        const isDarkTheme = ref(false);
        const selectedHobby = ref(null);
        const animatingTraits = ref([]);

        // 个人信息
        const personalInfo = reactive({
            name: '张大帅',
            title: '算法工程师',
            school: '北京航空航天大学',
            location: '北京市',
            email: 'zds@example.com',
            phone: '+86 136-5279-5659'
        });

        // 技能数据
        const skills = reactive([
            { name: 'Vue.js', level: 90, icon: 'fab fa-vuejs', hover: false },
            { name: 'React', level: 85, icon: 'fab fa-react', hover: false },
            { name: 'JavaScript', level: 95, icon: 'fab fa-js-square', hover: false },
            { name: 'TypeScript', level: 80, icon: 'fab fa-js-square', hover: false },
            { name: 'Node.js', level: 85, icon: 'fab fa-node-js', hover: false },
            { name: 'Python', level: 75, icon: 'fab fa-python', hover: false },
            { name: 'MySQL', level: 80, icon: 'fas fa-database', hover: false },
            { name: 'Git', level: 90, icon: 'fab fa-git-alt', hover: false }
        ]);

        // 兴趣爱好
        const hobbies = reactive([
            {
                name: '编程',
                description: '热爱编程，享受解决问题的过程',
                icon: 'fas fa-code'
            },
            {
                name: '摄影',
                description: '用镜头记录生活中的美好瞬间',
                icon: 'fas fa-camera'
            },
            {
                name: '旅行',
                description: '探索世界，体验不同的文化',
                icon: 'fas fa-plane'
            },
            {
                name: '阅读',
                description: '通过阅读不断充实自己',
                icon: 'fas fa-book'
            },
            {
                name: '音乐',
                description: '音乐是生活中不可缺少的调剂',
                icon: 'fas fa-music'
            },
            {
                name: '运动',
                description: '保持健康的身体和积极的心态',
                icon: 'fas fa-running'
            }
        ]);

        // 未来期望
        const expectations = reactive([
            {
                title: '技术成长',
                content: '希望能够在前沿技术领域持续学习和成长，成为技术专家，为团队和公司创造更大价值。',
                icon: 'fas fa-chart-line'
            },
            {
                title: '团队协作',
                content: '期望能够在优秀的团队中工作，与志同道合的伙伴一起解决有挑战性的问题。',
                icon: 'fas fa-users'
            },
            {
                title: '产品影响',
                content: '希望参与到能够影响千万用户的产品开发中，用技术改善人们的生活体验。',
                icon: 'fas fa-globe'
            }
        ]);

        // 个人特质
        const traits = reactive([
            '责任心强', '学习能力强', '团队合作', '创新思维',
            '问题解决', '沟通能力', '时间管理', '持续改进',
            '用户导向', '技术热情', '细节关注', '抗压能力'
        ]);

        // 滚动监听
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            showScrollTop.value = scrollTop > 300;

            // 检查各个区域是否进入视口
            checkSectionVisibility();
        };

        // 检查区域可见性
        const checkSectionVisibility = () => {
            const sections = [
                { element: '.skills-section', ref: skillsVisible },
                { element: '.hobbies-section', ref: hobbiesVisible },
                { element: '.expectations-section', ref: expectationsVisible },
                { element: '.traits-section', ref: traitsVisible }
            ];

            sections.forEach(section => {
                const element = document.querySelector(section.element);
                if (element && isElementInViewport(element)) {
                    section.ref.value = true;
                }
            });
        };

        // 检查元素是否在视口中
        const isElementInViewport = (element) => {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        };

        // 滚动到顶部
        const scrollToTop = () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        };

        // 切换主题
        const toggleTheme = () => {
            isDarkTheme.value = !isDarkTheme.value;
            document.documentElement.setAttribute(
                'data-theme', 
                isDarkTheme.value ? 'dark' : 'light'
            );
            localStorage.setItem('theme', isDarkTheme.value ? 'dark' : 'light');
        };

        // 选择爱好
        const selectHobby = (hobby) => {
            selectedHobby.value = selectedHobby.value === hobby ? null : hobby;
        };

        // 特质动画
        const animateTrait = (index) => {
            if (!animatingTraits.value.includes(index)) {
                animatingTraits.value.push(index);
                setTimeout(() => {
                    const idx = animatingTraits.value.indexOf(index);
                    if (idx > -1) {
                        animatingTraits.value.splice(idx, 1);
                    }
                }, 600);
            }
        };

        // 初始化主题
        const initTheme = () => {
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme) {
                isDarkTheme.value = savedTheme === 'dark';
                document.documentElement.setAttribute('data-theme', savedTheme);
            }
        };

        // 添加键盘快捷键
        const handleKeyPress = (event) => {
            // Ctrl/Cmd + D 切换主题
            if ((event.ctrlKey || event.metaKey) && event.key === 'd') {
                event.preventDefault();
                toggleTheme();
            }
            // 按 T 键回到顶部
            if (event.key === 't' || event.key === 'T') {
                scrollToTop();
            }
        };

        // 添加鼠标滚轮平滑滚动
        const handleWheel = (event) => {
            if (event.deltaY !== 0) {
                event.preventDefault();
                window.scrollBy({
                    top: event.deltaY,
                    behavior: 'smooth'
                });
            }
        };

        // 生命周期钩子
        onMounted(() => {
            // 初始化
            setTimeout(() => {
                isLoaded.value = true;
            }, 100);

            initTheme();
            checkSectionVisibility();

            // 添加事件监听器
            window.addEventListener('scroll', handleScroll);
            window.addEventListener('keydown', handleKeyPress);
            
            // 添加进度条动画延迟
            setTimeout(() => {
                skillsVisible.value = true;
            }, 500);

            // 添加页面加载完成后的特效
            setTimeout(() => {
                document.body.style.overflow = 'auto';
            }, 300);

            // 添加鼠标跟随效果
            let mouseX = 0;
            let mouseY = 0;
            
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                // 创建鼠标跟随粒子效果（可选）
                if (Math.random() > 0.95) {
                    createParticle(mouseX, mouseY);
                }
            });
        });

        onUnmounted(() => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('keydown', handleKeyPress);
        });

        // 创建粒子效果
        const createParticle = (x, y) => {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 4px;
                height: 4px;
                background: linear-gradient(45deg, #667eea, #764ba2);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: particleFloat 2s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        };

        // 添加粒子动画样式
        const addParticleStyles = () => {
            if (!document.getElementById('particle-styles')) {
                const style = document.createElement('style');
                style.id = 'particle-styles';
                style.textContent = `
                    @keyframes particleFloat {
                        0% {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                        }
                        100% {
                            opacity: 0;
                            transform: translateY(-100px) scale(0);
                        }
                    }
                `;
                document.head.appendChild(style);
            }
        };

        // 初始化粒子样式
        onMounted(() => {
            addParticleStyles();
        });

        return {
            // 响应式数据
            isLoaded,
            avatarHover,
            skillsVisible,
            hobbiesVisible,
            expectationsVisible,
            traitsVisible,
            showScrollTop,
            isDarkTheme,
            selectedHobby,
            animatingTraits,
            
            // 数据
            personalInfo,
            skills,
            hobbies,
            expectations,
            traits,
            
            // 方法
            scrollToTop,
            toggleTheme,
            selectHobby,
            animateTrait
        };
    }
}).mount('#app');