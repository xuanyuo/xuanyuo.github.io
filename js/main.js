// 10장: 페이지가 모두 로드된 뒤 실행
window.onload = function () {

    // ===== 1. 모바일 메뉴 열기/닫기 =====
    let menuBtn = document.getElementById('menu-btn');
    let gnb = document.getElementById('gnb');

    menuBtn.onclick = function () {
        gnb.classList.toggle('open');          // open 클래스가 있으면 빼고, 없으면 붙임
    };

    // 메뉴 링크를 누르면 메뉴 닫기
    let navLinks = document.querySelectorAll('#gnb a');
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].onclick = function () {
            gnb.classList.remove('open');
        };
    }

    // ===== 2. 다크 모드 =====
    let themeBtn = document.getElementById('theme-btn');

    themeBtn.onclick = function () {
        document.body.classList.toggle('dark');
        if (document.body.classList.contains('dark')) {
            themeBtn.textContent = '라이트 모드';
        } else {
            themeBtn.textContent = '다크 모드';
        }
    };

    // ===== 3. 시간대별 인사말 =====
    let hour = new Date().getHours();          // 0 ~ 23
    let greeting = document.getElementById('greeting');

    if (hour < 12) {
        greeting.textContent = '좋은 아침이에요!';
    } else if (hour < 18) {
        greeting.textContent = '좋은 오후예요!';
    } else {
        greeting.textContent = '좋은 밤이에요!';
    }

    // ===== 4. 관심 분야 카드 "자세히 보기" =====
    let moreBtns = document.querySelectorAll('.more-btn');

    for (let i = 0; i < moreBtns.length; i++) {
        moreBtns[i].onclick = function () {
            let detail = this.nextElementSibling;   // 버튼 바로 다음 요소(.detail)
            if (detail.style.display === 'block') {
                detail.style.display = 'none';
                this.textContent = '자세히 보기';
            } else {
                detail.style.display = 'block';
                this.textContent = '접기';
            }
        };
    }

    // ===== 5. 공부 기록 필터 =====
    let tabBtns = document.querySelectorAll('.tab-btn');
    let studyItems = document.querySelectorAll('.study-list li');

    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].onclick = function () {
            let lang = this.getAttribute('data-lang');

            // 눌린 버튼만 active
            for (let j = 0; j < tabBtns.length; j++) {
                tabBtns[j].classList.remove('active');
            }
            this.classList.add('active');

            // 선택한 언어의 항목만 보여 주기
            for (let j = 0; j < studyItems.length; j++) {
                if (lang === 'all' || studyItems[j].getAttribute('data-lang') === lang) {
                    studyItems[j].style.display = '';
                } else {
                    studyItems[j].style.display = 'none';
                }
            }
        };
    }

    // ===== 6. 방명록 =====
    let form = document.getElementById('guest-form');
    let guestList = document.getElementById('guest-list');
    let formMsg = document.getElementById('form-msg');

    form.onsubmit = function (event) {
        event.preventDefault();                // 새로고침(기본 동작) 막기

        let name = document.getElementById('guest-name').value.trim();
        let text = document.getElementById('guest-text').value.trim();

        // 빈 칸 검사
        if (name === '' || text === '') {
            formMsg.textContent = '이름과 내용을 모두 입력해 주세요.';
            formMsg.className = 'form-msg error';
            return;
        }

        // 새 방명록 요소 만들기
        // innerHTML 대신 textContent를 써서, 사용자가 입력한 HTML/스크립트가 실행되지 않게 함
        let li = document.createElement('li');
        let strong = document.createElement('strong');
        let p = document.createElement('p');
        strong.textContent = name;
        p.textContent = text;
        li.appendChild(strong);
        li.appendChild(p);

        guestList.insertBefore(li, guestList.firstChild);   // 맨 위에 추가

        form.reset();
        formMsg.textContent = '방명록이 등록되었어요!';
        formMsg.className = 'form-msg success';
    };

    // ===== 7. 맨 위로 버튼 =====
    let topBtn = document.getElementById('top-btn');

    window.onscroll = function () {
        if (window.scrollY > 300) {
            topBtn.style.display = 'block';
        } else {
            topBtn.style.display = 'none';
        }
    };

    topBtn.onclick = function () {
        window.scrollTo(0, 0);
    };
};
