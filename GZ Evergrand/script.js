// 获取所有按钮和所有内容板块
const buttons = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

// 为每个按钮添加点击事件
buttons.forEach(button => {
    button.addEventListener('click', function() {
        // 1. 移除所有按钮的激活样式
        buttons.forEach(btn => btn.classList.remove('active'));
        // 2. 为当前点击的按钮添加激活样式
        this.classList.add('active');

        // 3. 获取这个按钮要控制的板块的ID
        const tabId = this.getAttribute('data-tab');
        
        // 4. 隐藏所有内容板块
        contents.forEach(content => content.classList.remove('active'));
        
        // 5. 通过ID显示对应的内容板块
        const activeContent = document.getElementById(tabId);
        if (activeContent) {
            activeContent.classList.add('active');
        }
    });
});