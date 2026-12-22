// Synthetic designer-style test fixture, not an actual compiled project.
partial class NestedForm
{
    private void InitializeComponent()
    {
        this.panel = new System.Windows.Forms.Panel();
        this.name = new System.Windows.Forms.TextBox();
        this.email = new System.Windows.Forms.TextBox();
        this.phone = new System.Windows.Forms.TextBox();
        this.ok = new System.Windows.Forms.Button();
        this.cancel = new System.Windows.Forms.Button();
        this.panel.TabIndex = 0;
        this.name.TabIndex = 0;
        this.email.TabIndex = 0;
        this.ok.TabIndex = 1;
        this.cancel.TabIndex = 2;
        this.ok.Text = "OK";
        this.cancel.Text = "";
        this.panel.Controls.AddRange(new System.Windows.Forms.Control[] {
            this.name, this.email, this.phone
        });
        this.Controls.Add(this.panel);
        this.Controls.Add(this.ok);
        this.Controls.Add(this.cancel);
    }
}
