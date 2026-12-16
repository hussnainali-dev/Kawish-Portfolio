using System.ComponentModel.DataAnnotations;

namespace KawishPortfolio.Users.Dto
{
    public class ChangeUserLanguageDto
    {
        [Required]
        public string LanguageName { get; set; }
    }
}