package com.artive.web.config;

import com.artive.web.domain.*;
import com.artive.web.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final ServiceItemRepository serviceItemRepository;
    private final PortfolioRepository portfolioRepository;
    private final CategoryRepository categoryRepository;
    private final AdminUserRepository adminUserRepository;

    @Override
    public void run(String... args) {
        seedServiceItems();
        seedPortfolios();
        seedCategories();
        seedAdminUser();
    }

    private void seedServiceItems() {
        if (serviceItemRepository.count() == 0) {
            log.info("Seeding service items...");
            serviceItemRepository.saveAll(List.of(
                    ServiceItem.builder()
                            .title("영상 제작")
                            .description("브랜드 스토리를 담은 고퀄리티 영상 콘텐츠를 제작합니다.")
                            .icon("Video")
                            .displayOrder(1)
                            .build(),
                    ServiceItem.builder()
                            .title("브랜딩 디자인")
                            .description("브랜드 아이덴티티부터 패키지까지 토탈 브랜딩 솔루션을 제공합니다.")
                            .icon("Palette")
                            .displayOrder(2)
                            .build(),
                    ServiceItem.builder()
                            .title("웹 개발")
                            .description("반응형 웹사이트와 앱을 기획부터 개발까지 원스톱으로 진행합니다.")
                            .icon("Globe")
                            .displayOrder(3)
                            .build(),
                    ServiceItem.builder()
                            .title("SNS 마케팅")
                            .description("효과적인 소셜 미디어 전략으로 브랜드 인지도를 높입니다.")
                            .icon("Megaphone")
                            .displayOrder(4)
                            .build()
            ));
        }
    }

    private void seedPortfolios() {
        if (portfolioRepository.count() == 0) {
            log.info("Seeding portfolios...");
            portfolioRepository.saveAll(List.of(
                    Portfolio.builder()
                            .title("Brand Film - 현대자동차")
                            .category("영상")
                            .imageUrl("https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600")
                            .build(),
                    Portfolio.builder()
                            .title("CI/BI 리뉴얼 - 카카오뱅크")
                            .category("브랜딩")
                            .imageUrl("https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600")
                            .build(),
                    Portfolio.builder()
                            .title("반응형 웹사이트 - 스타트업 A")
                            .category("웹")
                            .imageUrl("https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600")
                            .build(),
                    Portfolio.builder()
                            .title("SNS 캠페인 - 나이키 코리아")
                            .category("마케팅")
                            .imageUrl("https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600")
                            .build(),
                    Portfolio.builder()
                            .title("프로모션 영상 - 삼성전자")
                            .category("영상")
                            .imageUrl("https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600")
                            .build(),
                    Portfolio.builder()
                            .title("패키지 디자인 - 아모레퍼시픽")
                            .category("브랜딩")
                            .imageUrl("https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600")
                            .build()
            ));
        }
    }

    private void seedCategories() {
        if (categoryRepository.count() == 0) {
            log.info("Seeding categories...");

            // 1. 배우 지망생
            Category actor = Category.builder()
                    .name("배우 지망생")
                    .description("영화, 드라마, 웹드라마 등 연기 분야 지망생")
                    .displayOrder(1)
                    .build();
            actor.getFields().addAll(List.of(
                    CategoryField.builder().category(actor).fieldName("height").fieldLabel("키").fieldType("number").displayOrder(1).build(),
                    CategoryField.builder().category(actor).fieldName("weight").fieldLabel("체중").fieldType("number").displayOrder(2).build(),
                    CategoryField.builder().category(actor).fieldName("acting_experience").fieldLabel("연기경험").fieldType("select").displayOrder(3)
                            .options("[\"없음\",\"1년 미만\",\"1-3년\",\"3년 이상\"]").build(),
                    CategoryField.builder().category(actor).fieldName("preferred_genre").fieldLabel("희망장르").fieldType("select").displayOrder(4)
                            .options("[\"드라마\",\"영화\",\"웹드라마\",\"단편영화\",\"기타\"]").build(),
                    CategoryField.builder().category(actor).fieldName("introduction").fieldLabel("자기소개").fieldType("textarea").displayOrder(5).build()
            ));
            categoryRepository.save(actor);

            // 2. 모델 지망생
            Category model = Category.builder()
                    .name("모델 지망생")
                    .description("패션, 광고, 잡지 등 모델 분야 지망생")
                    .displayOrder(2)
                    .build();
            model.getFields().addAll(List.of(
                    CategoryField.builder().category(model).fieldName("height").fieldLabel("키").fieldType("number").displayOrder(1).build(),
                    CategoryField.builder().category(model).fieldName("weight").fieldLabel("체중").fieldType("number").displayOrder(2).build(),
                    CategoryField.builder().category(model).fieldName("shoe_size").fieldLabel("신발사이즈").fieldType("number").displayOrder(3).build(),
                    CategoryField.builder().category(model).fieldName("waist").fieldLabel("허리").fieldType("number").displayOrder(4).build(),
                    CategoryField.builder().category(model).fieldName("portfolio_url").fieldLabel("포트폴리오URL").fieldType("text").displayOrder(5).build(),
                    CategoryField.builder().category(model).fieldName("introduction").fieldLabel("자기소개").fieldType("textarea").displayOrder(6).build()
            ));
            categoryRepository.save(model);

            // 3. 키즈 모델
            Category kids = Category.builder()
                    .name("키즈 모델")
                    .description("아동 모델 및 아역 배우 지망생")
                    .displayOrder(3)
                    .build();
            kids.getFields().addAll(List.of(
                    CategoryField.builder().category(kids).fieldName("guardian_name").fieldLabel("보호자명").fieldType("text").isRequired(true).displayOrder(1).build(),
                    CategoryField.builder().category(kids).fieldName("guardian_phone").fieldLabel("보호자연락처").fieldType("text").isRequired(true).displayOrder(2).build(),
                    CategoryField.builder().category(kids).fieldName("height").fieldLabel("키").fieldType("number").displayOrder(3).build(),
                    CategoryField.builder().category(kids).fieldName("weight").fieldLabel("체중").fieldType("number").displayOrder(4).build(),
                    CategoryField.builder().category(kids).fieldName("experience").fieldLabel("경험유무").fieldType("select").displayOrder(5)
                            .options("[\"없음\",\"있음\"]").build(),
                    CategoryField.builder().category(kids).fieldName("profile_description").fieldLabel("프로필사진설명").fieldType("textarea").displayOrder(6).build()
            ));
            categoryRepository.save(kids);

            // 4. 시니어
            Category senior = Category.builder()
                    .name("시니어")
                    .description("시니어 모델 및 배우 지망생")
                    .displayOrder(4)
                    .build();
            senior.getFields().addAll(List.of(
                    CategoryField.builder().category(senior).fieldName("height").fieldLabel("키").fieldType("number").displayOrder(1).build(),
                    CategoryField.builder().category(senior).fieldName("weight").fieldLabel("체중").fieldType("number").displayOrder(2).build(),
                    CategoryField.builder().category(senior).fieldName("available_field").fieldLabel("가능분야").fieldType("select").displayOrder(3)
                            .options("[\"연기\",\"모델\",\"CF\",\"기타\"]").build(),
                    CategoryField.builder().category(senior).fieldName("career").fieldLabel("경력사항").fieldType("textarea").displayOrder(4).build(),
                    CategoryField.builder().category(senior).fieldName("introduction").fieldLabel("자기소개").fieldType("textarea").displayOrder(5).build()
            ));
            categoryRepository.save(senior);

            // 5. 크리에이터
            Category creator = Category.builder()
                    .name("크리에이터")
                    .description("유튜브, 틱톡 등 콘텐츠 크리에이터")
                    .displayOrder(5)
                    .build();
            creator.getFields().addAll(List.of(
                    CategoryField.builder().category(creator).fieldName("channel_url").fieldLabel("채널URL").fieldType("text").displayOrder(1).build(),
                    CategoryField.builder().category(creator).fieldName("subscriber_count").fieldLabel("구독자수").fieldType("number").displayOrder(2).build(),
                    CategoryField.builder().category(creator).fieldName("main_genre").fieldLabel("주요장르").fieldType("select").displayOrder(3)
                            .options("[\"뷰티\",\"먹방\",\"브이로그\",\"게임\",\"교육\",\"기타\"]").build(),
                    CategoryField.builder().category(creator).fieldName("introduction").fieldLabel("자기소개").fieldType("textarea").displayOrder(4).build()
            ));
            categoryRepository.save(creator);

            // 6. 보컬/댄서
            Category vocalDancer = Category.builder()
                    .name("보컬/댄서")
                    .description("보컬리스트 및 댄서 지망생")
                    .displayOrder(6)
                    .build();
            vocalDancer.getFields().addAll(List.of(
                    CategoryField.builder().category(vocalDancer).fieldName("major_genre").fieldLabel("전공장르").fieldType("select").displayOrder(1)
                            .options("[\"보컬\",\"댄스\",\"보컬+댄스\"]").build(),
                    CategoryField.builder().category(vocalDancer).fieldName("career").fieldLabel("경력").fieldType("select").displayOrder(2)
                            .options("[\"없음\",\"1년 미만\",\"1-3년\",\"3년 이상\"]").build(),
                    CategoryField.builder().category(vocalDancer).fieldName("portfolio_url").fieldLabel("포트폴리오URL").fieldType("text").displayOrder(3).build(),
                    CategoryField.builder().category(vocalDancer).fieldName("introduction").fieldLabel("자기소개").fieldType("textarea").displayOrder(4).build()
            ));
            categoryRepository.save(vocalDancer);

            // 7. 뮤지컬 배우
            Category musical = Category.builder()
                    .name("뮤지컬 배우")
                    .description("뮤지컬 배우 지망생")
                    .displayOrder(7)
                    .build();
            musical.getFields().addAll(List.of(
                    CategoryField.builder().category(musical).fieldName("height").fieldLabel("키").fieldType("number").displayOrder(1).build(),
                    CategoryField.builder().category(musical).fieldName("weight").fieldLabel("체중").fieldType("number").displayOrder(2).build(),
                    CategoryField.builder().category(musical).fieldName("musical_career").fieldLabel("뮤지컬경력").fieldType("select").displayOrder(3)
                            .options("[\"없음\",\"1년 미만\",\"1-3년\",\"3년 이상\"]").build(),
                    CategoryField.builder().category(musical).fieldName("available_role").fieldLabel("가능역할").fieldType("select").displayOrder(4)
                            .options("[\"주연\",\"조연\",\"앙상블\",\"무관\"]").build(),
                    CategoryField.builder().category(musical).fieldName("vocal_part").fieldLabel("보컬파트").fieldType("select").displayOrder(5)
                            .options("[\"소프라노\",\"알토\",\"테너\",\"바리톤\",\"베이스\"]").build(),
                    CategoryField.builder().category(musical).fieldName("introduction").fieldLabel("자기소개").fieldType("textarea").displayOrder(6).build()
            ));
            categoryRepository.save(musical);

            log.info("Seeded 7 categories with fields.");
        }
    }

    private void seedAdminUser() {
        if (adminUserRepository.count() == 0) {
            log.info("Seeding admin user...");
            adminUserRepository.save(
                    AdminUser.builder()
                            .username("admin")
                            .password("admin1234")
                            .name("관리자")
                            .role("SUPER_ADMIN")
                            .build()
            );
            log.info("Seeded admin user: admin / admin1234");
        }
    }
}
